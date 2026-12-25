## Samasya

**Har poochi gayi tower ke liye batao ki uski seeti sab tak kab pahunchti hai.**

```text
Input                     Output
10                        4 5 5 3
1 2 3 4 -1 -1 -1 5 -1 6
4
1 6 3 2
```

Sample 1 me towers 6 aur 3 sabse lambe raaste ke sire hain. Tower 1, tower 6 se 4 lines aur tower 3 se 1 line door hai, to jawab bada wala, 4.

## Samasya samjho

- Tower ka jawab us se sabse door wali tower ki doori hai.
- Seeti upar aur neeche dono taraf jaati hai.
- Ek hi tree par hazaron sawaal ho sakte hain.

> **Note:** Sabse lamba raasta top tower se guzre ye zaroori nahi.

## Hal tak pahuncho

### Example 1: line aur ek side tower

Line 1, 2, 3, 4 lo aur tower 5 ko tower 2 se latkao. 1 se search: aakhri 4 milta hai. 4 se search: towers 1 aur 5 dono 3 lines door hain, maano 1 liya. Sire 4 aur 1 se tower 5, 3 aur 2 lines door hai, to 3. Tower 2, 2 aur 1 door hai, to 2.

**Kyun ye example?** Side tower sira nahi hai, phir bhi uski sabse door tower do siron me se ek hai.

### Brute force

Har sawaal ke liye seeti dobara failao. 10^4 towers aur 10^4 sawaalon me ye 10^8 steps hain.

### Optimal

Kisi bhi tower se search karo aur aakhri mili tower lo: wo sabse lambe raaste ka ek sira hai. Usse search karo, aakhri mili tower doosra sira hai. Teesri search doosre sire se dooriyan deti hai. Tree me kisi bhi jagah se sabse door wali tower in do siron me se ek par hoti hai, to har jawab do rakhe numbers me bada hai.

## Code likho

Input padho, `hearTimes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:whistle-relay-from-many-towers-run]]

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: sirf ek sira use karna, ya maan lena ki sabse door tower top se hokar hi milti hai.

**Sabse lambe raaste ke do sire har farthest-distance sawaal ka jawab dete hain.**
