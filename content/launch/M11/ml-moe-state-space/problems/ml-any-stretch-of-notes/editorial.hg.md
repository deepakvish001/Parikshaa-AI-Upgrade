## Samasya

**Ek lambi dhun ke bahut se tukdon ke baad ki state nikaalo, jab har note state ko matrix se guna karke vector jodta hai.**

```text
Input      Output
1          1.500000 6.000000
2 2 4 3    7.000000 -3.000000
0 1        5.000000 2.000000
1 0
1 0
0.5 0
0 1
0 2
0 1 1 0
0 2 4 2
1 1 7 -3
1 4 8 0
```

Tukda 1 pehle key 0 sunta hai, jo dono numbers ki adla badli karke pehle mein 1 jodti hai, phir key 1, jo pehle ko aadha karke doosre mein 2 jodti hai: (4, 2), (3, 4), (1.5, 6).

## Samasya samjho

- `right` wala note nahi suna jaata, isliye tukde ki lambai `right - left` hai.
- Matrix ki row ka absolute jod zyada se zyada 1 hai, isliye states kabhi phatti nahi.

> **Note:** State space layers graphics card par aise hi chalti hain: jude steps se kai workers ek chain baant lete hain.

## Hal tak pahuncho

### Example 1: haath se jude teen notes

Ek number. Key u h ko 0.5h + 1 banati hai, key v h ko -h + 3. Dhun u, v, u hai. u aur v jodne par -(0.5h + 1) + 3 = -0.5h + 2. Use u se jodne par 0.5(-0.5h + 2) + 1 = -0.25h + 2. h = 4 se jawab 1 hai. Note dar note: 3, 0, 1.

**Kyun ye example?** Isme jodne ke dono niyam dikhte hain, aur ye bhi ki v pehle aur u baad mein alag hota: 0.5(-h + 3) + 1 = -0.5h + 2.5.

### Brute force

Har tukde ka har note suno. 12,000 tukde aur 100,000 tak notes par ye lagbhag ek billion steps hain.

### Optimal

Har jagah ke liye agle `width` notes ka juda hua step rakho, shuru mein ek ek note. Dugni width ka block matlab yahan ka block aur phir `width` jagah aage ka block. Lambai 13 ka tukda 1 + 4 + 8 notes hai: baayein sire par size 1 ka block lo, 1 aage badho, phir 4 ka block, phir 8. Ek size wale saare tukde ek hi batched product mein chalte hain, aur memory mein ek hi size rehta hai.

## Code likho

Input padho, `play_stretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n m^3 + q m^2) log n) hai aur extra space O(n m^2) hai.

Aam galti: Product ko padhne ke kram mein likhna. Pehla note state ko sabse pehle chhoota hai, isliye uski matrix daayein khadi hoti hai.

**Do steps milkar usi tarah ka ek step banein, to koi bhi chain taiyaar blocks mein kat sakti hai.**
