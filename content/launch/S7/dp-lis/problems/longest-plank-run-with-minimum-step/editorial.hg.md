## Samasya

**Aane ke kram me takhte chuno, har ek pichhle se kam se kam d lamba, jitne zyada ho sakein.**

```text
Input          Output
6 3            3
5 2 6 8 5 11
```

d = 3 ke saath takhte 2, 5, 8 chalte hain, aur 2, 8, 11 bhi. Chautha takhta kabhi fit nahi hota.

## Samasya samjho

- Aane ka kram badal nahi sakta.
- Chune hue padosiyon ke beech step `d` ya zyada hona chahiye.
- Sirf takhton ki ginti print hoti hai.

> **Note:** `d` 1 ho to ye strictly badhti lambai poochhta hai.

## Hal tak pahuncho

### Example 1: ek takhta jise replace nahi karna

d = 4 aur takhte 1, 9, 3, 6 lo. 1 aur 9 ke baad ends 1 aur 9 hain. Takhta 3 kisi ke baad nahi aa sakta, aur 1 usse chhota start hai, to kuch nahi badalta. Takhta 6, 1 ke baad aakar 2 ki chain 6 par khatam karta hai, jo 9 ki jagah leta hai.

**Kyun ye example?** Isse dikhta hai ki rakha hua end tabhi badalta hai jab naya takhta chhota ho.

### Brute force

Har takhte ko saare pehle walon se milaao. 100000 takhton par karib 5 billion checks, bahut slow.

### Optimal

Har size ke liye sirf sabse chhoti aakhri lambai matter karti hai. Size ke saath ye values badhti hain. To naya takhta `x` theek un sizes ke baad aata hai jinka end `x - d` tak hai. Binary search unhe ginta hai. Takhta ek badi chain banata hai; use tabhi rakho jab wo rakhe hue end se neecha ho.

## Code likho

Input padho, `longestRun` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-plank-run-with-minimum-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: bina compare kiye rakha hua end overwrite karna. `d` 1 se bada ho to naya takhta usse lamba ho sakta hai.

**Har length ka best end rakho, aur unme search karo.**
