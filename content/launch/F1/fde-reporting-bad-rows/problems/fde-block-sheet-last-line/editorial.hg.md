## Samasya

**Office ne jo bhi jod type kiya hai use jaancho, aur sirf wahi cells batao jahan galti hui.**

```text
Input
1
[{"row": 2, "kind": "school", "boys": 40, "girls": 35, "total": 75}, {"row": 3, "kind": "school", "boys": 21, "girls": 30, "total": 51}, {"row": 4, "kind": "cluster", "schools": 2, "boys": 61, "girls": 56, "total": 126}, {"row": 5, "kind": "school", "boys": 10, "girls": 12, "total": 22}, {"row": 6, "kind": "cluster", "schools": 1, "boys": 10, "girls": 12, "total": 22}, {"row": 7, "kind": "block", "schools": 4, "boys": 71, "girls": 77, "total": 148}]

Output
[{"column": "girls", "right": 65, "row": 4, "typed": 56}, {"column": "schools", "right": 3, "row": 7, "typed": 4}]
```

Pehle cluster mein 65 girls hain, par kisi ne 56 type kiya, wahi digits ulte. Block line 4 schools ginti hai aur hain 3. Block ki girls sahi hain, kyunki unhe schools se milaya jaata hai.

## Samasya samjho

- Jod sirf school lines se bante hain, doosre jodon se kabhi nahi.
- Block ka apna chalta jod hai, kyunki kuch schools kisi cluster mein nahi hain.
- Khaali ka matlab "bataya nahi", isliye wo galat nahi ho sakta.

> **Note:** Agli call se pehle ye list row numbers ke saath bhej do. "Row 4, girls: typed 56, right 65" behas ko pyaar se khatam karta hai.

## Hal tak pahuncho

### Example 1: school jiske total ke do digits aapas mein badal gaye

Boys 14, girls 14, total 82 type hua. Sahi total 28 hai, isliye ye cell batayi jaati hai. Cluster line 82 kehti hai. Wo type kiye totals jodti hai, use bhi 82 milta hai, aur wo nahi batayi jaati. Ek galti, chitthi mein ek line.

**Kyun ye example?** Cluster ko 28 se milate to office ko ek galti ke liye teen shikayatein milti.

### Brute force

Har jod wali line ke liye sheet mein wapas upar jao aur uske schools phir se jama karo. Sahi hai, aur sirf bahut lambi sheets par dheema, par cluster kahan se shuru hota hai isme galti aasaan hai.

### Optimal

Do jod lekar ek baar neeche chalo. School ke khaali cells bharo, uska apna total jaancho, aur use dono mein jodo. Cluster line par pehle jod se milao aur use phir se shuru karo. Block line par doosre se milao.

## Code likho

Input padho, `check_totals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) for n lines hai aur extra space O(1) besides the answer hai.

Aam galti: Block ka jod cluster lines se banana. Isse cluster ki har galti dohrayi jaati hai aur bina cluster wale schools kho jaate hain.

**Detail se jodo, har level par milao, aur galti ek hi baar batao.**
