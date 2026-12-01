Aap pehle se jaante ho `n % 10` aakhri digit hai aur `n / 10` use hata deta hai. Loop ise tab tak dohraata hai jab tak kuch na bache:

```text
while (n > 0) {
    last = n % 10     // use the digit
    n = n / 10        // remove it
}
```

Har round daayein se ek digit sambhalta hai. `n` 0 hote hi loop rukta hai. **Udaharan 4** 40719 ke digits ginta hai: 5 round, isliye 5 digits.

Do siron par dhyaan:

- **n = 0:** condition `n > 0` turant jhooth hai, isliye loop zero baar chalta hai aur 0 digits batata. Par 0 me ek digit hai, isliye Udaharan 4 ise loop se pehle sambhalta hai.
- **Loop n ko mita deta hai.** Loop ke baad `n` 0 hai. Agar asli number abhi bhi chahiye, to pehle copy karo: `int original = n;`.

S1 ka aage wala digit chapter isi ek loop par bahut se sawaal banata hai: ulta karna, palindrome, digit jod.
