## Samasya

**Wo pehla step dhoondho jahan teen rokne wale rules mein se koi sach ho, aur rule ka naam do.**

```text
Input                  Output
2                      progress 3
6 2 2 5 0.5 0.1        progress 4
9 6 5.95 5.92 5 4.99
3 4
2 2
0.4 0.4
1 0
0.3 0.3
0 0
5 1 2 4 0.01 0.1
4 3 3.05 3.04 3.02
2
1
1
1
1
```

Case 1 mein loss 0.05 aur phir 0.03 girta hai, dono 0.1 se kam, isliye lagataar do chhote badlaav step 3 par poore hote hain.

## Samasya samjho

- Step 0 par hi `slope` ya `limit` se run ruk sakti hai.
- Step `i − 1` se `i` ka badlaav step `i` ka hai.
- Loss badhe to chhote badlaav ka silsila toot jaata hai.

> **Note:** Har rule doosron ki kami dhakta hai. Slope wala rule shor wali run par hamesha intezaar kar sakta hai, progress wale ko samtal shelf dhokha de sakti hai, aur limit sirf kharch bachati hai.

## Hal tak pahuncho

### Example 1: ek uchhaal wali run

Losses 5, 4.99, 5.01, 5, 4.99, tol_gain 0.1 aur patience 2. Step 1 chhota hai, ginti 1. Step 2 par loss badha, ginti 0. Step 3 chhota hai, ginti 1. Step 4 chhota hai, ginti 2: step 4 par ruko.

**Kyun ye example?** Badhne ko chhota maan lete to run step 2 par, uchhaal ke beech mein, ruk jaati.

### Brute force

Har step par pichhle `patience` badlaav dobara dekho. 20,000 steps aur 1000 ki patience par ye 20 million baar dekhna ho sakta hai.

### Optimal

Har rule se akele uska pehla step poochho. `slope` ke liye har row ki length lo aur tolerance se kam wali pehli row dhoondho. `progress` ke liye gino ki har badlaav aakhri bade badlaav ya badhne se kitna aage hai; jo ginti pehle `patience` tak pahunche wahi step deti hai. `limit` `cap` hai. Teeno mein sabse chhota jeetta hai, aur barabari par list ka kram.

## Code likho

Input padho, `why_stop` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m * d) hai aur extra space O(m) hai.

Aam galti: Sirf `fall < tol_gain` likhna. Upar uchhalte loss ka girna negative hota hai, aur museebat wali run poori hui bata di jaati hai.

**Teen pehle steps, unmein sabse chhota.**
