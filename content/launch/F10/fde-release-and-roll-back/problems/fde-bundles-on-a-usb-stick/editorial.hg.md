## Samasya

**Stick ke har bundle ko parkho, phir chalte version se achhe bundles ki sabse achhi chain dhoondho.**

```text
Input
1
{"runs": "5.1.0", "bundles": [{"name": "may", "manifest": "{\"from\": \"5.2.0\", \"to\": \"5.3.0\", \"files\": [{\"path\": \"app.txt\", \"bytes\": 8, \"sha256\": \"47d69a9b130a18f9a9f86abb90f93f211636e707eea71cad9f7cec3971b0e3f6\"}]}", "phone": "96318597857e", "files": {"app.txt": "fares v"}}, {"name": "april", "manifest": "{\"from\": \"5.1.0\", \"to\": \"5.2.0\", \"files\": [{\"path\": \"app.txt\", \"bytes\": 8, \"sha256\": \"0ebb2337b541e1bbb3d13eb582ef42aabf372b897bd6fcd13b0f3b9b9f435bab\"}]}", "phone": "f87c4f2cd486", "files": {"app.txt": "fares v2"}}]}

Output
{"bad": {"may": "changed"}, "install": ["april"], "version": "5.2.0"}
```

`may` mein ek byte kam hai, isliye wo kharaab hai. Sirf `april` bachta hai, aur wo `5.2.0` par khatam hota hai.

## Samasya samjho

- Phone wala sum manifest ko bachata hai, aur manifest files ko.
- Checks ka kram maayne rakhta hai: jo text saabit nahi hua uska kuch bhi nahi padha jaata.
- "Extra" utna hi zaroori hai jitna "missing": aisi file kahin aur se aayi hai.

> **Note:** Asli bundles mein signature bhi hota hai. Phone wala sum tabhi tak kaafi hai jab tak tum awaaz pehchaante ho.

## Hal tak pahuncho

### Example 1: chaar achhe bundles

Machines `1.0.0` par hain. `a` `1.1.0` tak jaata hai, `b` `1.2.0` tak, `c` `1.1.0` se `1.3.0`, `d` `1.2.0` se `1.3.0`. `1.2.0` se sabse achha `d` hai, `1.1.0` se `c`. `1.0.0` se `a, c` aur `b, d` dono do bundles mein `1.3.0` par khatam hote hain, aur `a, c` pehle aata hai.

**Kyun ye example?** Yahan ant aur ginti barabar hain, isliye naam faisla karte hain.

### Brute force

Saari chains likho aur sort karo. Baarah bundles par ye 64 ya zyada ho sakti hain, aur har naya bundle mushkil badhata hai.

### Optimal

Har bundle par paanch checks unke kram mein chalao. Phir achhe walon par sabse naye start version se purane ki taraf chalo: bundle ka raasta wo khud hai aur uske ant se sabse achha raasta, jo pehle se pata hai. Har start ke liye behtar wala rakho.

## Code likho

Input padho, `read_stick` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s + b²) for s bytes on the stick and b bundles hai aur extra space O(b²) hai.

Aam galti: Hamesha sabse badi chhalaang lena. Wo wahan khatam ho sakti hai jahan se koi bundle aage nahi jaata.

**Pehle poochho ki bharosa kar sakte ho ya nahi, aur uske baad hi ki ye kahan le jaata hai.**
