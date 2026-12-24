## Samasya

**Har line failure ke baad kati jodiyan gino aur baaki ke losses jodo.**

```text
Input   Output
3 3 2   0 12
1 2 1   2 5
2 3 2
1 3 5
2 1
```

Line 2 fail hone par substation 3 tak sirf line 3 se pahunchte hain. Line 1 bhi jaaye to sirf substations 1 aur 3 jude rehte hain.

## Samasya samjho

- Har failure pehle walon me judta hai.
- Jodiyan unordered hain, har ek ek baar ginti hai.
- Kati jodiyan jod me kuch nahi jodtin.

> **Note:** Kuch print karne se pehle saare failures pata hain, to kisi bhi order me kaam kar sakte hain.

## Hal tak pahuncho

### Example 1: aakhir se kaam

Line 1, 2, 3 lo jiski dono lines fail hoti hain. Dono ke baad 3 jodiyan kati hain. Doosra failure theek karo to wahi haalat pehle failure ke baad wali hai, 2 kati jodiyan.

**Kyun ye example?** Isse dikhta hai ki ulta padhne par mushkil hataana aasaan jodna ban jaata hai.

### Brute force

Har failure ke baad saare loss shuru se nikaalo. Ye 150 substations par 300 bhaari computations hain, bahut slow.

### Optimal

Hati hui line kai entries bigaad sakti hai aur table bata nahi sakti kaunsi. Judi hui line aasaan hai: us se jaane wali best chain x se ek sire, paar, phir doosre sire se y. To pehle saari fail hone wali lines hataao aur ek baar Floyd-Warshall chalao. Phir aakhri se pehle failure tak do numbers likho, wo line wapas jodo, aur n square me har jodi update karo. Aakhir me records palat do.

## Code likho

Input padho, `stormReport` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lines-fail-one-by-one-run]]

Time complexity O(n³ + q · n²) hai aur extra space O(n² + m) hai.

Aam galti: repair ke baad likhna bajaye pehle ke, ya aakhir me records palatna bhool jaana.

**Jab deletions pehle se pata hon, to film ulti chalao.**
