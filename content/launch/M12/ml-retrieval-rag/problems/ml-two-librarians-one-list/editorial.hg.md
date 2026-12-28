## Samasya

**Do lagi hui lists ko har jagah ka hissa jod kar ek banao, aur sabse achhe `k` notes return karo.**

```text
Input                            Output
1                                3
5 2 4 3                          1 0.400000000
1.00 2.00                        2 0.333333333
7.000 0.000 3.000 9.000 0.000    3 0.200000000
0.100 0.800 0.500 -0.200 0.500
```

`depth` 2 hai, isliye har librarian do notes batata hai. Note 1 sense list mein sabse upar hai, jiska weight 2 hai, aur 2 / 5 baaki sabse zyada hai.

## Samasya samjho

- Sirf jagah maayne rakhti hai. Sabse achha word score 500 ho ya 5, hissa wahi milta hai.
- Word score 0 wala note word list mein hota hi nahi.
- Bada `c` shuru ki jagahon ko ek jaisa banata hai, isliye dono lists mein hona zyada kaam aata hai.

> **Note:** `depth` par kaatna jodne se pehle hota hai. Jagah `depth + 1` wale note ko kuch nahi milta, chahe uska score kitna bhi paas tha.

## Hal tak pahuncho

### Example 1: teen notes, dono weights 1

`c` = 2 aur `depth` 2 lo. Word list 0, 1 hai aur sense list 2, 1. Note 0 aur 2 ko 1 / 3 milta hai. Note 1 ko 1 / 4 + 1 / 4 = 1 / 2 milta hai aur wo pehla hai; phir 0, phir 2.

**Kyun ye example?** Note 1 kabhi pehla nahi tha, phir bhi jeetta hai kyunki dono librarian ne use bataya. Jodne ka matlab hi yahi hai.

### Brute force

Har note ko dono lists mein shuru se dhoondho. 20,000 notes aur 1000 ki lists par ye seedhe Python mein lagbhag 40 million kadam hain.

### Optimal

Ulta socho: har note se uski jagah mat poochho, har jagah ko apna note dhoondhne do. Lage hue note numbers ek score array ke index hain, aur `w / (c + 1)`, `w / (c + 2)` wagairah hisse wahan ek hi baar mein jud jaate hain. Doosra array nishaan rakhta hai ki kaun list mein hai. Sirf nishaan wale notes ko ghatte score aur badhte number se lagao.

## Code likho

Input padho, `one_list` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Zero word scores ko ant mein laga dena par list mein chhod dena. Phir unhe kuch na milne par bhi hissa milta hai.

**Scores ghar par rehte hain, jagah safar karti hai.**
