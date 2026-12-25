## Samasya

**Wo tower batao jiske fail hone par sabse zyada subscribers bina service ke reh jaate hain.**

```text
Input             Output
6 6               2 60
5 10 20 30 40 5
100001
1 2
2 3
3 4
2 5
5 6
1 6
```

Towers 3 aur 4 ke liye exchange tak ka raasta sirf tower 2 se hai, to uske fail hone ka nuksaan 10 + 20 + 30 = 60 hai. Koi aur akela failure isse bada nahi.

## Samasya samjho

- Service matlab kisi bhi fibre tower tak raasta, kisi khaas tak nahi.
- Fail hue tower ke apne subscribers hamesha gine jaate hain.
- Total 3 * 10^9 tak ja sakta hai, isliye 64 bits lo.

> **Note:** Fibre tower bhi fail ho sakta hai. Tab baaki fibre towers ko uska kaam karna padta hai.

## Hal tak pahuncho

### Example 1: ek tower ke neeche latakta loop

Tower 1 fibre hai, tower 2 usse juda hai, aur towers 3, 4, 5 ek loop hain, jisme 3, 2 se juda hai. Tower 3 fail ho to towers 4 aur 5 kat jaate hain, jabki wo aapas me abhi bhi jude hain. Unke links sirf tower 3 tak wapas jaate hain.

**Kyun ye example?** Kisi hisse ke apne kai links ho sakte hain aur phir bhi wo ek tower par nirbhar ho sakta hai.

### Brute force

Har tower ko baari se hatao aur saare fibre towers se search karo. Ye 80000 tak towers aur links par 30000 searches hain, bahut slow.

### Optimal

Exchange ke liye ek node jodo aur use har fibre tower se jodo. Ab tower ke paas service theek tab hai jab wo us node tak pahunch sake. Exchange se depth-first search chalao aur har tower ka visit time `disc` aur wo sabse pehla time `low` rakho jahan uska subtree ek extra link se pahunchta hai. Tower `x` hatne par child `c` ka subtree theek tab kat-ta hai jab `low[c] ≥ disc[x]`. Un subtrees ke subscribers `s_x` me jodo. Exchange kabhi nahi hatta, isliye start ke liye koi alag case nahi.

## Code likho

Input padho, `worstTower` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:failed-tower-cuts-most-subscri-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: `low[c] > disc[x]` lagana, jo ek link ka test hai, tower ka nahi.

**Kai sources ek source ban jaate hain jab tum un sabse juda ek node jod do.**
