## Samasya

**Optimiser ki aath readings mein se wo ek dhoondo jo report kiye loss deti hai, phir usse baaki loss batao.**

```text
Input                   Output
1                       1.26602635 0.31932247 1.25429988 0.30658088 0.85756884 0.00000000 0.81906644 0.03662016
1                       5
0.1 0.5 0.9 0.1 0.5     2.90181108 1.30482997
2                       2.14229154
1
3
2 1 2
2.90181108 1.98935834
2
1 3
```

Reading 5 (raw, outside, decoupled) step 1 ke baad 2.90181108 deti hai, jaisa report hua; sabse paas wali doosri reading 0.0366 door hai. Step 3 tak chalane par loss 1.30482997 milta hai.

## Samasya samjho

- Report kiya loss step ke baad ka seedha loss hai, decay penalty ke bina.
- Pooche gaye steps report kiye steps se pehle, beech mein ya baad mein ho sakte hain, isliye jeetne wali ko `x0` se dobara chalao.
- Numbers `0.000001` ke andar chalte hain, 1 se badi values ke anupaat mein.

> **Note:** Ye baatein alag alag samay par asar dikhati hain: correction pehle steps mein, epsilon jab gradient chhote hon, decay bahut steps ke baad. Shuru ka ek loss do readings ke liye lagbhag barabar ho sakta hai.

## Hal tak pahuncho

### Example 1: haath se ek step

a = 1, b = 0, x = 2, lr 0.1, dono rates 0.9, eps 0.01, decay 0.5, reading 1 (corrected, outside, decoupled) lo. Gradient 2 hai, m = 0.2 aur v = 0.4. Correct karke ye 2 aur 4 hain, isliye move 2 / 2.01 = 0.995025. Naya x 2 - 0.0995025 - 0.1 = 1.8004975 aur loss 1.620896.

**Kyun ye example?** Coupled decay mein gradient 3 hota aur bhaag 3 / 3.01, lagbhag utna hi: division decay ko chhupa deta hai.

### Brute force

Aathon readings ko steps aur parameters ke loop se chalao. Sabse bade size par ye 16 million dheeme steps hain.

### Optimal

Teen flags wala step poore arrays par likho. Code 0 se 7 ko aakhri report kiye step tak chalao, har step ke baad loss rakho, aur report kiye steps par sabse bada farq lo. Sabse chhota gap reading ka naam batata hai. Use aakhri pooche gaye step tak ek baar aur chalao.

## Code likho

Input padho, `reproduce_run` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(8 * K * d) hai aur extra space O(K + d) hai.

Aam galti: Corrected averages ko rakhe hue averages mein wapas likh dena, ya decoupled decay ko hile hue x se lena. Tab koi reading fit nahi hoti, aur sabse chhota gap poore bharose se galat naam batata hai. Sabse achhe gap ka size hamesha dekho.

**Jab text k baatein khuli chhode, to report kiye numbers ko chunne do, aur dekho ki jeetne wala aakhri digit tak milta hai.**
