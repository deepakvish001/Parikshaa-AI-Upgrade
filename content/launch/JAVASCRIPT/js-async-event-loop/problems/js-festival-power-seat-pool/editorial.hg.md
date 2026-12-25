## Samasya

**Alag size wali jobs ko order mein, bina zyada units liye, kaise chalao?**

```text
Input        Output
3 3          start 1 0
2 ok 10 5    start 2 10
2 fail 3 7   start 3 10
1 ok 1 9     1 ok 5
             2 fail e7
             3 ok 9
             end 13
```

Job 1 shuru hone ke baad ek hi unit khaali hai. Job 2 ko do chahiye, to wo rukti hai, aur job 3 fit hote hue bhi aage nahi ja sakti. Time 10 par job 1 khatam hoti hai, teeno units khaali, aur jobs 2 aur 3 saath shuru hoti hain.

## Samasya samjho

- Start khaali units par depend karta hai, chalti jobs ki ginti par nahi.
- Results jobs ke order mein hain, jo bhi pehle khatam ho.

> **Note:** failure aur throw bhi success ki tarah units chhodte hain.

## Hal tak pahuncho

### Example 1: kharab stall

4 units aur sizes 3, 1 aur 4 ki jobs lo. Pehli do saath shuru hoti hain aur kuch khaali nahi bachta. Doosri pehle khatam hoti hai aur 1 chhodti hai, jo 4 ke liye kam hai. Pehli khatam hoti hai, saare 4 khaali, aur teesri shuru.

**Kyun ye example?** kuch units khaali hone ka matlab ye nahi ki agli job shuru ho sakti hai.

### Brute force

Haath se simulate karo: finish times ki list rakho, sabse pehle wale par jao, uske units lautao aur jo fit ho shuru karo. Times mil jaate hain, par durations pehle se chahiye, jo asli program ke paas nahi hote.

### Optimal

`free` aur `next` rakho. `pump` function `jobs[next]` ko tab tak shuru karta hai jab tak size fit ho. Shuru karte hi units lo, phir `run()` ko `new Promise` ke andar call karo, taaki throw rejection ban jaaye. Use `try` mein `await` karo, result index `i` par rakho, units lautao, aur ya to bahar wala promise resolve karo ya `pump` phir call karo. Har job ek baar shuru hoti hai.

## Code likho

Input padho, `runStalls` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: units sirf success par lautana. Phir ek failure generator ko hamesha ke liye chhota kar deta hai, aur queue shayad kabhi na chale.

**Capacity gino, jobs nahi, aur har raaste par lautao.**
