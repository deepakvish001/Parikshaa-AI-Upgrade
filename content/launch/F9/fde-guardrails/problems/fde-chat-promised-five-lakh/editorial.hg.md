## Samasya

**Reply ke wo amounts aur time batao jo case ke facts mein nahi hain.**

```text
Input
2
{"reply": "We will pay Rs. 5,00,000 within 2 days.", "facts": {"rupees": [300000], "hours": [360]}}
{"reply": "Your cover is Rs 3 lakh. A claim takes up to 15 days!", "facts": {"rupees": [300000], "hours": [360]}}

Output
[{"rupees": 500000}, {"hours": 48}]
[]
```

5,00,000 matlab 500,000 rupaye aur 2 din matlab 48 hours. Facts mein 300,000 aur 360 hain, isliye dono daave list mein aate hain.

## Samasya samjho

- Facts ek hi unit mein hain, reply kai units mein. Reply ko facts ki unit mein lao, ulta kabhi nahi.
- "Facts mein nahi" ka matlab jhooth nahi. Matlab ye hai ki ye number hamein kisi ne nahi diya.
- Kram aur repeat waise hi rehte hain, taaki koi insaan reply ke saath list padh sake.

> **Note:** Aam taur par agla kadam hai model se un numbers ki list ke saath ek baar aur poochhna, aur na bane to insaan ko dena.

## Hal tak pahuncho

### Example 1: ghutne ke operation par ek reply

"Do you have the bill of Rs. 90,000? We pay Rs 1.2 lakh in 3 weeks." Pehla sentence sawaal hai. Doosra 120,000 rupaye aur 504 hours deta hai. Facts 120000 aur 336 hon to sirf 504 hours return hote hain.

**Kyun ye example?** Isme `Rs` ke baad dot, ek sawaal, ek decimal aur ek week, sab ek hi reply mein hain.

### Brute force

Haath se words mein kaato aur units ki table ke saath ek word peeche aur ek aage dekho. Chalta hai, par likhne ke har naye tareeke ke liye ek aur branch lagti hai.

### Optimal

`Rs.` ka dot hatao, sentences mein kaato, sawaal hatao. Ek pattern dono tarah ke daave unke kram mein dhoondhta hai. Har ek ko exact decimals se poore rupaye ya hours mein badlo aur uski list mein dekho.

## Code likho

Input padho, `unbacked` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per reply hai aur extra space O(n) hai.

Aam galti: Ye poochhna ki "5,000" text facts mein kahin hai ya nahi. Wo 25,000 ke andar bhi hai, aur 5000 mein nahi hai.

**Values milao, likhne ka tareeka nahi.**
