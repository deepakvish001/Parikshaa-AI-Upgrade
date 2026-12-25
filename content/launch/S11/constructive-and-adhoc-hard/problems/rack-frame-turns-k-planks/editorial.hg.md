## Samasya

**Ring par k takhton wale frame ke liye kam se kam jagahein chuno taaki sab takhte polish taraf ho jayein.**

```text
Input    Output
1        2 2 5
6 4
101101
```

Jagah 2 aur 5 ke turns theek chaaron khurdare takhte badalte hain. Ek turn chaar lagataar padosi leta hai, jo yahan fit nahi hota.

## Samasya samjho

- Har jagah zyada se zyada ek baar use hoti hai, aur kram matter nahi karta.
- Takhta j ko ring par `j−k+1..j` wali jagahein palatti hain.
- Turns ki ginti sabse chhoti chahiye, palte gaye takhton ki nahi.

> **Note:** Seedhi line ko baayein se sweep kar sakte hain, par ring ka koi baayan sira nahi.

## Hal tak pahuncho

### Example 1: paanch takhte

n = 5, k = 3, row 11100 lo. gcd 1 hai, to saari jagahein ek cycle me hain aur ek bit free hai. Bit ka ek chunav jagah 1 par ek turn deta hai. Doosra chunav takhte ki equation nahi maanta, to allowed nahi.

**Kyun ye example?** Isse dikhta hai ki yahan free bit sach me free nahi.

### Brute force

Jagahon ke saare 2^n set try karo.

### Optimal

`x_j` batata hai ki jagah j use hui ya nahi. Takhta j aur j−1 milane par `x_j xor x_{j−k} = s_j xor s_{j−1}` milta hai. j, j+k, j+2k chalte hue jagahein `g = gcd(n,k)` cycles me bant jati hain, har ek n/g lambi. Koi cycle band na ho to -1. Warna har cycle ulta karne tak tay hai. Ab takhta 1 ki equation kaam aati hai: uski window har cycle ko k/g baar chhooti hai. k/g even ho to ye seedha check hai. Odd ho to ulte kiye cycles ki ginti ki parity tay hai. Har jagah sasta side lo, aur parity galat ho to sabse chhote farak wala cycle badlo.

## Code likho

Input padho, `frameTurns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rack-frame-turns-k-planks-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: ise line ki tarah solve karna, ya farak lene me khoyi parity condition bhool jaana.

**Farak equations aasaan karta hai par ek equation kho deta hai; use wapas lagao.**
