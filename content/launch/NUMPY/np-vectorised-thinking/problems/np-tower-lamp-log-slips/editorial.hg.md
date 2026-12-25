## Samasya

**Repeat hoti readings ke log ko bina Python loop ke zyada se zyada `k` second ki parchiyon mein kaise badlein?**

```text
Input               Output
1                   3 2 3 2 2 5 2
9 3
0 0 2 2 2 2 2 5 5
```

Pehle do second andhera hai. Colour 2 paanch second chalta hai, `k = 3` se 3 aur 2 ki parchiyan banti hain. Colour 5 do second chalta hai aur ek parchi leta hai.

## Samasya samjho

- Colour ke har badlav par run khatam hota hai, andhere mein jaane ya aane par bhi.
- Andhere wale runs baantne ka kaam karte hain par likhe nahi jaate.
- Kisi parchi ki length kabhi `0` nahi hoti.

> **Note:** pehle runs nikalo, andhere wale baad mein hatao.

## Hal tak pahuncho

### Example 1: jo run poora fit ho

`a = [0, 8, 8, 8, 8]` aur `k = 2` lo. Starts positions 0 aur 1 hain, to lengths 1 aur 4. Andhera run hata diya. Length 4 ko `(4 + 2 - 1) // 2 = 2` parchiyan chahiye, aur aakhri ko `4 - 1 * 2 = 2` milta hai.

**Kyun ye example?** length `k` se poori divide hoti hai, aur yahin remainder wala formula galat `0` deta hai.

### Brute force

Do indexes se log par chalo aur har run ke tukde karo. Ye sahi aur linear hai, par har kadam dheema Python kaam hai; array wala tareeka wahi kuch passes mein NumPy ke andar kar deta hai.

### Optimal

Har reading ko pichli se compare karo aur aage `True` lagao, kyunki pehli reading hamesha run shuru karti hai. `True` ki positions starts hain, aur `n` jodkar unke differences lengths hain. Jalte runs rakho. Har ek ko `count = (length + k - 1) // k` parchiyan chahiye. `count.sum()` jagah wala `k` ka array banao, phir har run ki aakhri parchi, jo `np.cumsum(count) - 1` se milti hai, mein `length - (count - 1) * k` likho. Colours `np.repeat` se aate hain.

## Code likho

Input padho, `slips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: pehle zeros hata dena, jisse do alag flashes jud jaate hain.

**Run wahan shuru hota hai jahan padosi alag hon; baaki sab positions se nikalta hai.**
