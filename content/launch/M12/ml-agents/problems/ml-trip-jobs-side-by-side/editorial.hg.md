## Samasya

**Ek doosre par tiki jobs ko thodi lines par chalao, hamesha wo ready job jiske peeche sabse lambi chain hai, ya un jobs ke naam do jo kabhi nahi chal saktin.**

```text
Input     Output
2         plan 7 7
4 1 2     0 2 0 3
2 2 3 4   loop 3
2 3       0 1 2
4 3 2
1 1 1 1
0 1
1 0
1 2
```

Job 2 sirf 3 minute ki hai par tail 7 hai, isliye wo jobs 0 aur 1 se pehle jaati hai aur trip 7 minute mein plan hoti hai.

## Samasya samjho

- Chain anginat lines ke saath laga samay hai, isliye koi plan usse pehle khatam nahi ho sakta.
- Circle ke peeche wali jobs bhi atki hain, sirf uske andar wali nahi.
- Jo bhi ek minute par khatam hota hai, wo kuch shuru hone se pehle khatam hota hai.

> **Note:** Sabse lamba tail pehle chunna achha niyam hai par hamesha sabse behtar plan nahi. Bilkul sabse behtar plan bahut mushkil sawaal hai.

## Hal tak pahuncho

### Example 1: chai aur ticket

Do lines; job 0 ko 4, job 1 ko 1, job 2 ko 1 lagta hai aur wo 5 minute ki job 3 kholti hai. Tail 4, 1, 6 aur 5 hain. 0 par jobs 2 aur 0 shuru hoti hain. 1 par job 3 ready hai aur job 1 se aage nikalti hai. Job 1, 4 par shuru hoti hai, aur sab 6 par khatam.

**Kyun ye example?** Job 1 shuru se ready thi, phir bhi baad mein aayi job ke liye rukti hai.

### Brute force

Har minute sab jobs dekho. Ek chain mein 1,000 minute tak ki 20,000 jobs hon to ye 20 million minute hain, har ek mein 20,000 baar dekhna.

### Optimal

Jo kisi ka intezaar nahi karti un jobs ko hatao; jo bache wo atki hain. Wahi kram ulta padhne se ek hi baar mein har tail milta hai. Phir chalti jobs ko unke ant ke heap mein aur ready jobs ko tail aur number ke heap mein rakho. Agle ant par koodo, us ant wali sab jobs ko khatam hone do, aur khaali lines bharo.

## Code likho

Input padho, `plan_jobs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + m) log n) hai aur extra space O(n + m) hai.

Aam galti: Har ek ant ke baad turant chun lena. Usi minute doosri job khatam hokar kuch zyada zaroori khol sakti hai.

**Jo abhi khatam hota hai sab khatam karo, phir wo shuru karo jis par sabse zyada kaam tika hai.**
