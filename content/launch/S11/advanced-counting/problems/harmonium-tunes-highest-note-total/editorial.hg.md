## Samasya

**a upar aur b neeche beats wali har dhun ki sabse badi height jodo.**

```text
Input   Output
2 1     4
```

Height 1 par teeno dhunein pahunchti hain. Height 2 par sirf upar-upar-neeche. To sum 3 + 1 = 4 hai.

## Samasya samjho

- Dhun `0` se `a - b` tak `+1` aur `-1` steps ka path hai.
- Peak me shuruaat bhi ginti hai, isliye wo kabhi negative nahi.
- In beats wali saari dhunein ginni hain, zero se neeche jaane wali bhi.

> **Note:** Koi upar wali beat na ho to har peak 0 hai.

## Hal tak pahuncho

### Example 1: neeche se zyada upar beats

3 upar aur 1 neeche beat lo. 4 dhunein hain. Height 1 aur 2 par chaaro pahunchti hain, kyunki har dhun 2 par khatam hoti hai. Height 3 ke liye saari upar beats pehle chahiye, yaani 1 dhun. Ye `C(4, 4)` bhi hai. Sum 4 + 4 + 1 = 9.

**Kyun ye example?** Isme dono tarah ki heights dikhti hain: end se neeche wali aur upar wali.

### Brute force

Har dhun banao aur uska sabse ooncha point rakho. Dono ki das lakh beats ho to dhunon ki ginti me karib 600000 digits hain.

### Optimal

Peak p ka matlab 1 se p tak har pahunchi height ke liye ek point. To har height h par pahunchne wali dhunein jodo. Agar h, a − b se bada nahi, to har dhun h par ya usse upar khatam hoti hai, sab ginti hain. Warna h par pehli visit ke baad ki har beat ulat do. Ab dhun 2h − (a − b) par khatam hoti hai, yaani usme b + h upar beats hain. Ye ulatna wapas ho sakta hai, to ginti C(a+b, b+h) hai. Dono case ek saath C(a+b, max(a, b+h)) hain.

## Code likho

Input padho, `peakTotal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:harmonium-tunes-highest-note-t-run]]

Time complexity O(a + b) hai aur extra space O(a + b) hai.

Aam galti: end height se neeche wali heights par bhi flip formula lagana. Wahan wo kam dhunein deta hai.

**Maximums ka sum, har level par pahunchne wale paths ki ginti ka sum hai.**
