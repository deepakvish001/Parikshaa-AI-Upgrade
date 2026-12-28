## Samasya

**Guesses ko gaadiyon se aise jodo ki total cost sabse kam ho, aur us jodi ka loss nikaalo.**

```text
Input                 Output
1                     -0.50000000 0.69314718
2 1 1 1 1 1 0.5
0 0 0.5 0.5 0.2 0.2
0 0 0.5 0.7 0.2 0.2
0 0.5 0.5 0.2 0.2
```

Car par baithe guess ki cost -0.5 hai aur doosre ki zyada, isliye pehla judta hai. Barabar logits par dono class losses log 2 hain, weights kuch bhi hon.

## Samasya samjho

- Jodne mein probability lagti hai, loss mein uska logarithm.
- Bina juda guess `w_empty` weight se ginta hai, fraction ke upar bhi aur neeche bhi.
- Gaadiyan guesses se zyada hon to kuch gaadiyan hissa nahi leti.

> **Note:** Training mein jodne ka gradient nahi liya jaata. Wo sirf batata hai ki kaun kya seekhega; gradient loss se behta hai.

## Hal tak pahuncho

### Example 1: do guesses, do cars

Costs: guess 1 ki 1 aur 2, guess 2 ki 2 aur 9. Sabse sasta pehle lene par 1 aur phir 9, total 10. Guess 1 ko car B par le jaane mein 2 lagta hai, aur guess 2 car A ko 2 mein leta hai: total 4.

**Kyun ye example?** 1 se 2 ka ek chhota peeche ka kadam baad mein 7 bachata hai.

### Brute force

Har jodi aazmao. 10 aur 10 par ye 3.6 million hain, 200 aur 200 par kabhi khatam nahi hota.

### Optimal

L1, GIoU aur probabilities ko `(N, M)` tables ki tarah banao. Chhoti side ki rows ek ek karke jodo. Nayi row se pahunche hue columns ka set badhao: hamesha sabse paas ka column lo; wo kisi ka ho to uski row se aage badho. Rows aur columns ki prices har reduced cost ko 0 ya zyada rakhti hain, isliye jo pehla khaali column mile wahi sabse sasti chain ka ant hai. Prices badhao, pairs ko chain par khiskao. Har step kuch array operations hai.

## Code likho

Input padho, `match_and_loss` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(min(N, M)^2 max(N, M)) hai aur extra space O(N M) hai.

Aam galti: Baar baar sabse chhoti entry lena. Aasaan photos par sahi lagta hai aur bheed wale lot mein fail hota hai.

**Ab tak ki sabse achhi jodi rakho, aur har naye ko sabse sasti chain par dhakka dene do.**
