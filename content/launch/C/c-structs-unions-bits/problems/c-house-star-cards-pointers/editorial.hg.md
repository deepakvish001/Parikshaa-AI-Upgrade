## Samasya

**Kaunse functions asli card badalte hain, aur kaunse sirf copy dekhte hain?**

```text
Input    Output
2 4      2 10
1 90     0 30 0 0
0 0      1 1 1
1 1 20   1 15 1 10
2 2 30
3 1 2
2 1 5
```

90 points mein 20 milkar 110 hote hain, isliye card 1 ko doosra star milta hai aur 10 bachte hain. Card 2 ka preview 30 points dikhata hai jabki card par ab bhi kuch nahi.

## Samasya samjho

- `award` ko address milta hai, isliye uske badlaav return ke baad bhi rehte hain.
- `preview` ko copy milti hai, isliye wo us copy ko khul kar badal sakta hai.

> **Note:** `from` aur `to` ek hi card ho sakte hain.

## Hal tak pahuncho

### Example 1: card khud ko deta hai

Ek card par 2 stars hain. `give_star` ko uska address do baar milta hai. `from` se stars ghat kar 1 hote hain. `to` se phir badh kar 2 ho jaate hain, kyunki dono naam usi memory tak pahunchte hain. Function 1 return karta hai.

**Kyun ye example?** dono badlaavon ka order tabhi nuksaan nahi karta jab dono asli card par hon.

### Brute force

Points ek ek karke jodo aur 100 hote hi star banao. Sahi hai, par 10000 ke award mein 10000 steps lagte hain.

### Optimal

`award` mein members tak `->` se pahuncho. Points jodo, `points / 100` stars mein jodo aur `points % 100` rakho. `preview` mein parameter pehle se card ki copy hai, isliye us par `award(&c, p)` call karo aur use return karo. `give_star` mein `from->stars` check karo, phir use ghatao aur `to->stars` ko seedha badhao. Har request constant time leti hai.

## Code likho

Input padho, `award` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: dono cards ko local structs mein copy karke wapas likhna; jab dono pointers ek hi card ke hon, doosra write pehle ko mita deta hai aur bina kisi wajah ke ek star paida ho jaata hai.

**Struct badalna ho to pointer do, copy par kaam karna ho to struct do.**
