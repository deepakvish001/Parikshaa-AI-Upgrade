## Samasya

**Har sawaal ke liye sabse chhoti fine ceiling batao jisse students l se r kam se kam T dein.**

```text
Input           Output
5 4             33
40 10 70 0 25   69
1 5 101         -1
1 3 119         1
2 4 81
3 3 1
```

Pehle sawaal ke paanch fines 40, 10, 70, 0 aur 25 hain. Ceiling 33 par wo 33, 10, 33, 0 aur 25 dete hain, yaani 101. Doosre sawaal ko ceiling 69 chahiye, kyunki 10 + 40 + 69 = 119.

## Samasya samjho

- Student kabhi fine se zyada nahi deta, aur ceiling se zyada bhi nahi.
- Ceiling 0 ya koi bhi poora number ho sakti hai.
- Jawab -1 tabhi hai jab poore fines bhi kaafi nahi.

> **Note:** Sums 3 × 10^13 tak jaate hain, isliye 64-bit integers lo.

## Hal tak pahuncho

### Example 1: fine se sorted chhe students

Order me fines 2, 3, 5, 9, 12, 20 hain aur 34 chahiye. Ceiling 5 par total 2 + 3 + 5 × 4 = 25, kam hai. Ceiling 9 par 2 + 3 + 5 + 9 × 3 = 37, kaafi hai. To ceiling 5 se upar aur zyada se zyada 9 hai. Teen chhote fines 10 dete hain, aur teen students bache 24 baantte hain, to C = 8.

**Kyun ye example?** Do padosi fines pata chalte hi jawab ek upar round hone wala division hai.

### Brute force

Har range ke fines sort karke upar chalo. 30000 students par 20000 sawaal ke liye bahut slow.

### Optimal

C badhne par jama paisa badhta hai. Agar ceiling kisi fine v ke barabar ho, to paisa chhote fines ka jod plus v guna baaki students hai. To bas value order me wo pehla fine dhoondhna hai jahan ye T tak pahunche. Aisa segment tree banao jiske leaves sabse chhote se sabse bade fine wale students hain. Har node apne roll numbers sorted aur unke fines ke prefix sums rakhta hai, to do binary search se pata chalta hai ki l..r ke kitne andar hain aur unka kitna fine hai. Root se utro: left child ke sabse bade fine ke barabar ceiling test karo. Kaafi ho to left, warna left child ko poora paid gino aur right. Leaf par bacha paisa baaki students me upar round karke baanto.

## Code likho

Input padho, `fineCeilings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fine-ceiling-to-collect-target-run]]

Time complexity O((n + q log n) log n) hai aur extra space O(n log n) hai.

Aam galti: division neeche round karna, jisse T se kam jama hota hai.

**Value se sort karo, nodes me positions rakho, aur ek descent border dhoondh deta hai.**
