## Samasya

**Tool ko theek karo taaki unit tabhi dead gina jaaye jab wo har batch ki har photo par 0 ho.**

```text
Input    Output
1        0.33333333
1 1 2
3
1 -1 1
0 0 -5
1
2
1
-3
```

Pehla unit photo 2 par jaagta hai aur doosra photo -3 par. Sirf teesra kabhi nahi jaagta, isliye layer ka ek tihai dead hai.

## Samasya samjho

- Theek 0 output se unit nahi jaagta.
- Har layer ko pichhli layer ke outputs milte hain, zeros bhi.
- Photos ko batches mein kaatne ke tareeke se jawab nahi badalna chahiye.

> **Note:** Jo unit sach mein dead hai use gradient bhi nahi milta, isliye wo khud wapas nahi aa sakta. Jo units kuch photos par aaram karte hain wo aam baat hai aur kaam ke hain.

## Hal tak pahuncho

### Example 1: do batches, do units

Unit A batch 1 mein 0, 3 deta hai aur batch 2 mein 0, 0. Unit B sirf zeros deta hai. Akele batch 2 mein dono dead lagte hain. Dono batches jodne par A ek baar jaaga hai aur bari ho jaata hai, isliye share 2 mein se 1 hai.

**Kyun ye example?** Unit A ek poore batch mein chup hai, aur isi se tool ne dhokha khaya.

### Brute force

Har photo ko akele seedhe loops se layers se guzaaro aur unit ko pehli baar 0 se upar jaate hi kaat do. Ye sahi hai par 32 units ki layer par dheema hai.

### Optimal

"Har jagah zero" ka matlab hai batch 1 mein zero aur batch 2 mein zero aur aage bhi. Isliye batches ke results "and" se judte hain, aur memory har unit ko dead maan kar shuru hoti hai. Mila hua program unhe "or" se jodta tha aur bina nishaan ke shuru karta tha, jo doosre sawaal ka jawab hai: kya koi aisa batch tha jisme unit soya?

## Code likho

Input padho, `dead_shares` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rows · all weights) hai aur extra space O(all units) hai.

Aam galti: Jodne ka tareeka badalna par shuruaat nahi. False se bhari memory "and" ke baad bhi false rehti hai, aur koi unit kabhi dead nahi hota.

**"Sabke liye" wali baat "and" se judti hai aur true se shuru hoti hai.**
