## Samasya

**Pata karo ki table teer ko sirf lamba, chhota ya ulta karti hai ya nahi, aur kis number se.**

```text
Input   Output
3       yes 2.000000
2       no
3 1     no
0 2
1 -1
2
3 1
0 2
1 1
2
3 1
0 2
0 0
```

(1, -1) badal kar (3 - 1, 0 - 2) yaani (2, -2) banta hai, aur dono jagah 2 kehti hain. (1, 1) ke liye jagahen 4 aur 2 kehti hain, isliye teer ghoom gaya.

## Samasya samjho

- Negative number chalta hai: teer usi line par ulti taraf dekhta hai.
- Number 0 bhi chalta hai: naya teer saara zero hai.
- Zeros wala teer kabhi nahi chalta, kyunki us par har number fit ho jaata.

> **Note:** Aise teer ko eigenvector kehte hain, aur uske number ko eigenvalue.

## Hal tak pahuncho

### Example 1: ek aur khichaav

Table ki rows 2, 1 aur 1, 2, teer (3, 3). Naya teer (9, 9) hai. Pehli jagah 9 / 3 yaani 3 kehti hai, aur doosri bhi yahi kehti hai. Jawab yes, 3.

**Kyun ye example?** Isse dikhta hai ki teer ki length se farq nahi padta, sirf uski line se.

### Brute force

Har jagah naya bhaag purana exact fraction mein likho aur dekho ki sab ek jaise hain.

### Optimal

Ek product naya teer deta hai. Wo jagah lo jahan purana teer size mein sabse bada hai, taaki bhaag dena safe ho. Wahan ka ratio hi akela mumkin number hai. Purane teer ko usse guna karo aur har jagah naye teer se milao, zero wali jagahen bhi.

## Code likho

Input padho, `keeps_line` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2) hai aur extra space O(n) hai.

Aam galti: Bina dekhe pehli jagah se bhaag dena. Teer sahi hone par bhi wahan 0 ho sakta hai.

**Ek jagah number sujhati hai; saari jagahon ko maanna padta hai.**
