## Samasya

**Kaunse container mein teacher student ke marks ka pointer rakh sakta hai jab row dono ends par badalti hai?**

```text
Input    Output
7        55
2 50     80
1 70     1
5 1 5    55
7 2
6 1 10
8 2
3
```

Slip 1 tab li gayi thi jab student 2 aage nahi baitha tha, phir bhi wo student 1 tak pahunchti hai, jo ab position 2 par hai. Position se kiya badlaav bhi slip 2 se isi tarah dikhta hai.

## Samasya samjho

- Slip aapke apne storage ke andar ka pointer hai, isliye storage ko marks hilane nahi chahiye.
- Aage badlaav ho to positions badalti hain; slip position ke nahi, student ke peeche rehti hai.

> **Note:** type 7 position se poochhta hai, type 8 student se.

## Hal tak pahuncho

### Example 1: aage do naye students

A ko peeche baithao aur slip A lo. Phir B aur C ko aage baithao. A ab position 3 par hai. Slip A se likhne par wahi badalta hai jo `seat(2)` padhta hai, kyunki `int` khud kabhi nahi hila; sirf uska index badla.

**Kyun ye example?** index badalta hai par address nahi, aur yahi poori baat hai.

### Brute force

`list<int>` bhi har pointer sahi rakhta hai, par position `p` tak `p` nodes chalna padta hai. 40000 students aur beech ke 40000 sawaalon par ye lagbhag 800 million steps hain.

### Optimal

Socho ki har container kya vaada karta hai. `vector` `push_back` par saare elements badi jagah mein copy kar sakta hai, aur phir har purana pointer free ho chuki memory par hota hai. `deque` elements ko fixed blocks mein rakhta hai: kisi bhi end par push karne se koi element nahi hilta, aur end par pop sirf wahi element hataata hai. Isliye baaki ke pointers aur references sahi rehte hain, aur `d[i]` ab bhi constant time hai. Deque ke iterators alag baat hain: push unhe invalid kar deta hai, isliye pointer rakho, iterator nahi.

## Code likho

Ek `Row` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: marks ki doosri copy ka pointer de dena; phir copy aur seat alag kahani batate hain.

**Container ke andar ka pointer rakhne se pehle jaano ki kaunse operations use zinda rakhte hain.**
