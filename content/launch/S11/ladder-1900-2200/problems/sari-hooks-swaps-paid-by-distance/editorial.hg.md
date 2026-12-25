## Samasya

**Saris ko sort karo jab swap ka kharcha do hooks ki doori hai, sabse kam kul kharche me.**

```text
Input       Output
5           4
2 3 4 5 1   4 5
            3 4
            2 3
            1 2
```

Saris ko 1, 1, 1, 1 aur 4 kadam chalna hai, kul 8. Lambai d ka ek swap do saris ko d-d kadam le jata hai, to kharcha kam se kam 4 hai. Padosiyon ke chaar swaps theek 4 ke hain.

## Samasya samjho

- `home[i]` wo jagah hai jahan hook `i` wali sari ko pahunchna hai.
- Swap ki keemat uski lambai hai, 1 nahi.
- Sirf kul kharcha maayne rakhta hai, swaps ki ginti nahi.

> **Note:** Swap bound tabhi nibhata hai jab dono saris home ki taraf jaayein aur koi usse aage na nikle.

## Hal tak pahuncho

### Example 1: chaar ka ring

Homes 2, 4, 1, 3 lo. Dooriyan jodne par 6 hai, to kharcha 3 hona chahiye. Hook 4 bharo: uski sari hook 2 par hai. Hook 3 par hook 1 wali sari hai, to (2,3) swap karo, phir hook 4 par hook 3 wali sari hai, to (3,4) swap karo. Ab (1,2) swap karo. Lambai 1 ke teen swaps.

**Kyun ye example?** Aakhri hook wali sari seedha wahan kood nahi sakti bina doosri sari ko bahut door dhakele.

### Brute force

Saari arrangements par sabse saste raaste ki search chalao. Wo n! hain, to 12 hooks bhi bhaari hai.

### Optimal

Kul doori ka aadha lower bound hai, to aise swaps dhoondo jo kuch barbaad na karein. Hooks n se 1 tak bharo. Is hook wali sari `pos` par ho. `pos` tak ke hooks me wo saari saris nahi aa sakti jo wahan rehna chahti hain, kyunki ye wali aage jaana chahti hai. To kisi aage ke hook `j` par aisi sari hai jiska home `pos` ya usse pehle hai. `pos` aur `j` ka swap dono ki madad karta hai. `j` ko baayein se daayein ek baar scan karke target hook tak pahunch jate hain. Har hook par O(n).

## Code likho

Input padho, `planSwaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sari-hooks-swaps-paid-by-dista-run]]

Time complexity O(n^2) hai aur extra space O(n + k) hai.

Aam galti: har sari ko seedha uske home par swap karna. Doosri sari apne home se door chali ja sakti hai, aur wo doori do baar bharni padti hai.

**Jab kharche ka saaf lower bound ho, to aisa move dhoondo jo usme se kuch barbaad na kare.**
