## Samasya

**Pieces tab tak padho jab tak jude hue text mein ek poora stop word na aaye, phir sabse pehle wale se pehle ka text rakho.**

```text
Input                  Output
1                      "we_won_" 4
5 1
we_ wo n_t he_ma tch
the
```

Teen pieces ke baad text `we_won_t` hai. Chautha piece `the` ko poora karta hai. Usse pehle saat akshar hain, aur wahi rakhe jaate hain.

## Samasya samjho

- Pieces ki ginti is par hai ki pehla stop word kahan **khatam** hota hai.
- Rakha hua text is par hai ki sabse pehle wala kahan **shuru** hota hai.
- Jo pieces padhe hi nahi gaye, unka koi kaam nahi.

> **Note:** Jo chat program likhte likhte text dikhata hai, use bhi yahi dikkat hai. Use aakhri kuch akshar rok kar rakhne padte hain, kyunki wo kisi stop word ki shuruaat ho sakte hain.

## Hal tak pahuncho

### Example 1: teen pieces aur do stop words

Pieces `xa`, `bc`, `d`; stop words `abcd` aur `c`. Piece 1 ke baad text `xa` hai: kuch nahi. Piece 2 ke baad `xabc` hai: `c` poora hai, `abcd` abhi nahi. Padhna 2 pieces par khatam, aur `xab` rakha jaata hai.

**Kyun ye example?** `abcd` pehle shuru hota hai, par wo ek piece baad hi poora hota.

### Brute force

Har piece ke baad text ki har jagah par har stop word milao. Ek akshar ke 20,000 pieces par ye lagbhag 200 million jagah hain, plain Python mein bahut dheema.

### Optimal

Naye piece se pehle koi stop word poora nahi tha, isliye naya wala naye piece ke andar hi khatam hoga. Wo us piece se zyada se zyada `longest - 1` akshar pehle shuru ho sakta hai. Har stop word ko sirf wahin se dhoondo aur mili hui sabse chhoti jagah lo.

## Code likho

Input padho, `cut_at_stop` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(b · 20 · L) hai aur extra space O(L) hai.

Aam galti: Har piece ko akele dekhna, ya sirf pichhle piece ke saath. Ek akshar ke pieces hon to chaar akshar ka stop word chaar pieces par phaila hota hai.

**Stop word ka ant batata hai ki padhna kab rokna hai, uski shuruaat batati hai ki kahan kaatna hai.**
