## Samasya

**Zyada se zyada q sawaalon me number dhoondho, jab har jawab d sawaal der se aata hai.**

```text
Input     Output
5 1 4 4   4
          4
          2 3 4 5
```

Numbers 1 se 5 hain aur jawab ek sawaal der se aate hain. Sawaal 2, 3, 4 ko "na", "na", "haan" milta hai, to x 4 hai. Chautha sawaal sirf teesre ka jawab sunne ke liye hai.

## Samasya samjho

- `ask(m)` purane sawaal ka jawab lautata hai, `m` ka nahi.
- Sirf intezaar ke liye pooche gaye sawaal bhi gine jaate hain.
- Jaadugar `x` baad me chun sakta hai, to kismat kaam nahi aati.

> **Note:** `q` diya hua hai aur sabse achhi limit hai, to ek bhi barbaad sawaal zyada hai.

## Hal tak pahuncho

### Example 1: n = 3, d = 2, chaar sawaal

1 poochho. Koi jawab nahi aata, to "na" par daav lagao aur 2 poochho. Phir intezaar ke liye do baar 3 poochho. Teesra sawaal 1 ka jawab laata hai: "haan" to x = 1. "Na" ho to chautha sawaal 2 ka jawab laata hai aur 2 ya 3 tay karta hai.

**Kyun ye example?** Isse dikhta hai ki doosra sawaal tabhi kaam ka hai jab daav jeeta ho.

### Brute force

Range aadhi karo aur har jawab ka intezaar karo. Isme har baar d + 1 sawaal lagte hain: n = 10^18 aur d = 1 par 87 ki jagah 120.

### Optimal

f(t) wo sabse badi range hai jo t sawaalon me ho sakti hai. t ≤ d par koi jawab nahi aa sakta, to f(t) = 1. Pehla sawaal range ko do hisson me baantta hai. Jab uska jawab aata hai, tab tak d aur sawaal ho chuke hain. Wo poore kaam ke tabhi hain jab ek hi hisse me hon. Agar x doosre hisse me hai, to wo barbaad hain aur t − d − 1 sawaal bachte hain. To f(t) = f(t − 1) + f(t − d − 1). Khelne ke liye neeche se f(t − d − 1) numbers kaato, daav lagao ki x upar hai, aur t − 1 ke saath yahi karo. Pehle "haan" par us chhote hisse me jao aur bache hue sawaalon se phir shuru karo. Agar n, f(t) se chhota hai, to upar aur numbers maan lo; n se upar ke sawaal n ban jaate hain.

## Code likho

Input padho, `findNumber` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:late-answers-from-the-magician-run]]

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: barabar aadhon par daav lagana. Haara hua daav jeete hue se mehnga hai, to hisse barabar nahi hone chahiye.

**Jab do jawabon ka kharcha alag ho, to us ratio me baanto jitna har taraf abhi bhi solve ho sakta hai.**
