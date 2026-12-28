## Samasya

**Har parameter ke liye loss ka slope naapo aur us bataye gaye gradient ka naam do jo usse sabse door hai.**

```text
Input               Output
2                   W1 1 0 0.250000
1 2 1 1 0.001 0.1   none 0.090909
2 1
0
0
0
0
1
1
4
1.5
2
0
2
1 1 1 1 0.001 0.2
1
3
0
0
0
1
0
0
0
-4.4
```

Case 1 mein `W1` ki doosri entry ka slope 2 hai aur bataya gaya 1.5, isliye error 0.5 / 2 = 0.25 hai; baaki sab sahi hain.

## Samasya samjho

- Loss outputs par sum hai aur rows par mean.
- Error relative hai, isliye chhote bade sab gradients ek hi tarah parkhe jaate hain.
- Number 0.001 tab division ko safe rakhta hai jab dono slopes 0 ke paas hon.

> **Note:** Is jaanch mein har parameter ke liye do forward pass lagte hain. Log ise chhote network par code jaanchne ke liye chalate hain, training ke beech kabhi nahi.

## Hal tak pahuncho

### Example 1: ek weight, ek square

L(w) = w * w lo, w = 3 aur kadam 0.1. Loss 9.61 aur 8.41 hain, farq 1.20 hai, aur 1.20 / 0.2 = 6. Asli slope bhi 6 hai. Sirf ek taraf se (9.61 - 9) / 0.1 = 6.1 aata hai.

**Kyun ye example?** Isse dikhta hai ki dono taraf se dekhne par curve ke mudne wali galti hat jaati hai.

### Brute force

Wahi naap rows, units aur outputs par loops se. 600 parameters aur 600 rows par ye karodon steps hain.

### Optimal

Loss ko do matrix product se likho. Har entry ki purani value rakho, plus aur minus `eps` par naapo, purani value wapas likho aur relative error nikalo. Sabse bada error naam aur jagah ke saath yaad rakho, aur limit se sirf ant mein milao.

## Code likho

Input padho, `find_culprit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n * h * (d + k)) for q parameters hai aur extra space O(n * (h + k)) hai.

Aam galti: Entry ko theek wahi value wapas na dena. Phir aage ka har slope khiske hue network par naapa jaata hai.

**Haath se likhe gradient par tabhi bharosa karo jab loss khud haan kahe.**
