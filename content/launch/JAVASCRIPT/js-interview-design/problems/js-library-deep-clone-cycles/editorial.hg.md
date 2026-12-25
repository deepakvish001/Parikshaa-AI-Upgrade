## Samasya

**Objects, arrays, maps, sets aur cards ke jaal ko aise kaise copy karein ki copy ka shape wahi ho aur purana kuch bhi na chhua jaaye?**

```text
Input                   Output
3 2                     3
O 2 books @1 again @1   O 2 books @1 again @1
A 2 7 @2                A 2 7 @2
O 1 back @0             O 1 back @0
1 5                     3
2 9                     O 2 books @1 again @1
                        A 3 7 @2 5
                        O 2 back @0 new 9
                        shared 0
```

`books` wala array `again` mein bhi hai, isliye copy dono jagah ek hi naya array rakhti hai. Uske andar ka object root ko wapas point karta hai, aur copy mein wo naye root ko point karta hai. Push kiya `5` aur key `new` sirf copy mein dikhte hain.

## Samasya samjho

- "Har ek ki ek hi copy" utna hi zaroori hai jitna "nayi copy": shared array ko do baar copy karne se shape badal jaata hai.
- Map ki key ya set ka member container ho sakta hai, isliye wo bhi usi function se jaata hai.
- Card ki class uske prototype mein rehti hai.

> **Note:** `JSON.stringify` loop par ruk jaata hai, aur `structuredClone` card ki jagah plain object deta hai.

## Hal tak pahuncho

### Example 1: do shelves ki ring

Shelf `P` lo jiska `next` shelf `Q` hai, aur `Q.next` wapas `P` hai. `P` ko copy karte waqt khaali `P2` banta hai aur likh liya jaata hai ki `P` se `P2` bana. Uska `next` `Q` tak le jaata hai: khaali `Q2` usi tarah likha jaata hai. Ab `Q.next` `P` hai, jo likha ja chuka hai, isliye turant `P2` mil jaata hai. Dono copies bhar jaati hain aur ring band ho jaati hai.

**Kyun ye example?** bharne se pehle wala record na ho to walk hamesha ghoomti rahegi.

### Brute force

Purane aur naye pairs ki list rakho aur har value par use scan karo. Sahi hai, par 3000 entries aur 500 containers tak wo copy se kahin zyada scan karta hai.

### Optimal

Ek function `copy(v)` likho. Number waisa hi return hota hai. Jo container `Map` mein hai uski likhi hui copy return hoti hai. Warna khaali judwa banao (`[]`, `new Map`, `new Set`, ya usi prototype ke saath `Object.create`), use likho, aur tabhi har child ko copy karke usmein daalo. Har container ek hi baar bharta hai.

## Code likho

Input padho, `deepClone` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + e) hai aur extra space O(n) hai.

Aam galti: map ki values copy karna par nayi map mein purani keys daal dena; tab copy mein purane objects reh jaate hain.

**Pehle khaali copy likho, baad mein bharo.**
