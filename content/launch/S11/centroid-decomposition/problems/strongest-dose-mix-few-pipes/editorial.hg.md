## Samasya

**Zyada se zyada `k` pipes wale saare raaston me pipe codes ka sabse bada XOR dhoondho.**

```text
Input   Output
5 2     10
1 2 2
2 3 8
3 4 1
4 5 4
```

Ek pipe wale runs 2, 8, 1 aur 4 dete hain. Do pipes wale 10, 9 aur 5. To 10 jeetta hai, jabki teen pipes wali value 11 limit ke bahar hai.

## Samasya samjho

- Run ki value uske codes ka XOR hai.
- Zyada se zyada `k` pipes use ho sakti hain.
- Khaali run 0 deta hai.

> **Note:** Run lamba hone par XOR ghat bhi sakta hai, to lamba hamesha behtar nahi.

## Hal tak pahuncho

### Example 1: choice wale do arms

Junction `c` par arm values 1 pipe ke saath 5 aur 3 pipes ke saath 2 hain, doosri branches me. Naye arm ki value 2 hai, 2 pipes, aur `k = 4`. Wo sirf 2 pipes tak wale arms se jud sakta hai: 2 XOR 5 = 7. 3 pipes wala arm allowed nahi, chahe uski value behtar dikhti.

**Kyun ye example?** Pipe budget us saathi ko hata sakta hai jise saada trie chunta.

### Brute force

Har junction se `k` pipes tak chalo. `k` agar `n` ke paas ho to lagbhag 400 million steps.

### Optimal

Centroid `c` par `c` se guzarne wala raasta do arms hai. Uski value arm values ka XOR hai aur lengths judti hain. Arm values ko 16 level wale binary trie me daalo, aur har node me us se guzre arms ki sabse chhoti length rakho. `d` pipes wale naye arm ke liye upar wale bit se trie chalo, aur ulte bit wale child me tabhi jao jab uski sabse chhoti length `k - d` tak ho. Poori branch query karne ke baad hi insert karo. Phir `c` hatao aur har branch me dohrao.

## Code likho

Input padho, `strongest_mix` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:strongest-dose-mix-few-pipes-run]]

Time complexity O(16 · n log n) hai aur extra space O(16 · n) hai.

Aam galti: length sirf leaf par check karna, ya trie node me sabse chhoti ke bajaay pehli dekhi hui length rakhna.

**Greedy trie walk ke andar ki shart har step par check karo, subtree ki best value se.**
