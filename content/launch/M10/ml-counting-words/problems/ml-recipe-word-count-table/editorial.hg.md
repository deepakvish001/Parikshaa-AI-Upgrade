## Samasya

**Gino ki list ka har word har recipe mein kitni baar aata hai, dohraye gaye words jodkar.**

```text
Input         Output
1             1 0 3
6 2 3         1 1 0
0 0 0 1 1 0
2 0 2 1 0 2
```

Recipe 0 mein word 2 teen baar hai, isliye uska aakhri cell 3 hai. Editor ka code wahan 1 chhod deta.

## Samasya samjho

- `recipe[i]` aur `word[i]` saath chalte hain: dono milkar ek cell batate hain.
- `-1` list ke bahar ka word hai aur hata diya jaata hai.
- Shape `n_recipes` aur `n_words` se tay hai, chahe aakhri rows ya columns khaali rahen.

> **Note:** Is table ko bag of words kehte hain. Ye words ka kram bhool jaati hai aur sirf ginti rakhti hai.

## Hal tak pahuncho

### Example 1: chai ki do lines

2 recipes aur 3 words ki list lo. Jode hain (0, 1), (0, 1), (1, 2), (1, 0). Cell numbers `d * 3 + w` hain 1, 1, 5, 3. 0 se 5 tak ke numbers ginne par 0 2 0 1 0 1 milta hai. 3 ki rows mein modne par ye 0 2 0 aur 1 0 1 hai.

**Kyun ye example?** Cell 1 do baar aata hai, aur toota hua code yahi case kho deta hai.

### Brute force

Words par chalo aur har baar 1 jodo. Ye sahi hai, par 100000 words mein se har ek ke liye ek dheema Python step lagta hai.

### Optimal

Galti us line mein hai jo kai cells mein ek saath 1 jodti hai. Wo purani values padhti hai, 1 jodti hai, aur wapas likhti hai. Jo cell paanch baar aaya, use paanch baar wahi nayi value milti hai. Isliye har jode ko ek cell number banao, un numbers ko ek call se gino, saare `n_recipes * n_words` cells ki ginti maango, aur reshape karo. `np.add.at` se bhi ye theek ho jaata hai.

## Code likho

Input padho, `count_table` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m + n_recipes · n_words) hai aur extra space O(m + n_recipes · n_words) hai.

Aam galti: `-1` ko rehne dena. NumPy mein iska matlab aakhri column hai, isliye koi error nahi aata aur aakhri word ko aise counts milte hain jo uske the hi nahi.

**Dohraye gaye cells ko ginna padta hai, ek saajha update kaafi nahi.**
