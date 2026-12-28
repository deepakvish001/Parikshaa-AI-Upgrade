## Samasya

**Har number ko chhote float format ke sabse paas wale number ki tarah store karo, aur store hui value aur uska bit code dono do.**

```text
Input                Output
1                    1.250000000 -6.000000000 28.000000000 0.000000000 0.750000000
5 3 2                13 54 31 0 10
1.3 -5.9 100 0 0.7
```

1 aur 2 ke beech format mein sirf 1, 1.25, 1.5 aur 1.75 hain, isliye 1.3 ban jaata hai 1.25, jabki 100 sabse bade number 28 se bahut aage hai.

## Samasya samjho

- Har do ki power par doori dugni hoti hai; pehli power se neeche 0 tak wo barabar rehti hai.
- Codes sizes ke saath badhte hain, isliye agle bade size ka code hamesha agla hota hai.
- Yahan even code ka matlab even fraction hi hai, kyunki `M` kam se kam 1 hai.

> **Note:** Zyada exponent bits door tak aur 0 ke zyada paas pahunchte hain; zyada fraction bits ticks ko ghana karte hain. Paanch bits in mein se ek hi kaam achha kar sakte hain.

## Hal tak pahuncho

### Example 1: E = 2, M = 1

Bias 1 hai. e = 0 ke saath sizes 0 aur 0.5 hain; phir 1, 1.5, 2, 3, 4 aur 6. Number 2.5 theek 2 (code 4) aur 3 (code 5) ke beech hai, isliye wo 2 banta hai. Number 0.2 ban jaata hai 0.

**Kyun ye example?** Aathon sizes ek line par aa jaate hain, aur barabari aur chhote numbers dono ke niyam dikh jaate hain.

### Brute force

Saare sizes ki list banao aur sabse paas wala dhoondho. E = 8 aur M = 10 par list mein 262,144 sizes hain, aur usme 30,000 baar dhoondhna time mein kabhi poora nahi hota.

### Optimal

`np.frexp` har size ke neeche ki do ki power exact deta hai. Jahan wo 1 - bias se kam ho, use wahan tak uthao. Step wo power divided by `2^M` hai; size ko step se divide karna do ki power se exact division hai, isliye `np.rint` asli aadhe dekhta hai. Code exponent ki jagah plus steps ki ginti hai, aur jo ginti agli power tak pahunche wo carry ho jaati hai. Code aur value ko sabse bade par roko, phir sign jodo.

## Code likho

Input padho, `to_tiny` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: e = 0 wale numbers ko bhool jaana. Tab pehli do ki power se neeche ka sab kuch 0 ban jaata hai.

**Number jahan rehta hai wahan ka step dhoondho, baaki sirf poore number tak round karna hai.**
