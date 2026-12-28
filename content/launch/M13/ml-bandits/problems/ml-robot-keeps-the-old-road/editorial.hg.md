## Samasya

**Us robot ko theek karo jiske estimates ko nayi trips ke peeche chalna chahiye, par bahut trips ke baad wo hilte hi nahi.**

```text
Input                                          Output
1                                              0 1 0 0 1 0 0 1 1
9 2 0.2 0.5                                    46
7 6
6 6
9 6
8 5
1 4
2 4
1 4
3 5
1 4
0.35 0.15 0.85 0.65 0.15 0.85 0.55 0.65 0.35
0 1 0 1 1 0 0 1 0
```

Coins trip 2 aur 5 ko road 1 par bhejte hain. Road 0 ka estimate 8 hai jab uski trips dheemi hoti hain; 0.5 ke hisse use 5 aur phir 3 par laate hain. Road 1 5 par hai, isliye robot road badalta hai aur kul 46 kamata hai.

## Samasya samjho

- Spare road aazmane se us road ka estimate bhi badalta hai.
- `N` ek road ki trips ginta hai, saari trips nahi.
- Tie sabse chhote road number ko jaata hai.

> **Note:** Road ki pehli trip par `N` 1 hota hai, isliye uska hissa 1 hai aur shuruaati value 0 turant bhula di jaati hai.

## Hal tak pahuncho

### Example 1: chaar achhi trips aur ek kharab

Ek road 8, 8, 8, 8 aur phir 2 deti hai, `alpha` 0.5 hai. Plan ke hisaab se chaar trips ke baad estimate 8 hai, aur paanchvi ka hissa 0.5 hai, isliye wo 5 par girta hai. Kharab program 4, 6, 6.67, 7 par jaata hai, aur paanchvi trip ko sirf 0.2 hissa deta hai, isliye 6 par rukta hai.

**Kyun ye example?** Ek dheemi trip tez signal honi chahiye, aur yahan dikhta hai ki program use daba deta hai.

### Brute force

Har road ka har result rakho aur poori list se estimate dobara nikalo. 20,000 trips par ye 200 million steps tak jaata hai.

### Optimal

Kharab line `alpha` aur `1/N` mein se chhota number rakhti hai. Tab hissa hamesha girta rehta hai, aur estimate poore ateet ke plain average ke paas rehta hai. Plan bada wala chahta hai: jab trips kam hain tab sahi average, aur baad mein sabse nayi trip ke liye tay hissa `alpha`. Sirf ek shabd badalta hai, `min` se `max`.

## Code likho

Input padho, `drive` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n k) hai aur extra space O(n + k) hai.

Aam galti: Pehli trip se hi `alpha` lagana. Tab estimate ko 0 se chadhna padta hai, aur ek baar aazmayi achhi road bhi kamzor dikhti hai.

**Badalti duniya mein sabse naye result ka asar kabhi khatam nahi hona chahiye.**
