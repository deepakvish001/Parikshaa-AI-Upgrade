## Samasya

**Batao sabse bure tareeke se kitne costumes kho sakte hain ki saare actors phir bhi taiyaar ho sakein.**

```text
Input   Output
2 4 6   2
1 1
1 2
1 3
2 2
2 3
2 4
```

Do costumes khone par bhi actor 1 ke paas apne teen me se ek rehta hai, actor 2 ke paas bhi, aur dono milakar do rehte hain. Teesra khone par do logon ke liye ek costume bachta hai.

## Samasya samjho

- Pair batata hai ki costume actor ko fit hota hai.
- Khone wale costumes sabse bure tareeke se chune jaate hain.
- Jawab -1 matlab zero nuksaan bhi zyada hai.

> **Note:** Nuksaan kisi bhi group ko nishana bana sakta hai, aur groups aur sets itne hain ki sab aazma nahi sakte.

## Hal tak pahuncho

### Example 1: chaar costumes baantne wale teen actors

Actor 1 ko 1, 2, 3, actor 2 ko 2, 3, 4 aur actor 3 ko 1, 3, 4 fit hote hain. Har ek ke 3 option hain, to lagta hai jawab 2. Par teeno ke paas milakar sirf 4 costumes hain. 2 khone par 3 actors ke liye 2 bachte hain, to jawab 1.

**Kyun ye example?** Asli tests me kamzor group ek do actors se bada hota hai, aur akele ke options use chhupa dete hain.

### Brute force

t costumes ka har set hatao aur matching chalao. 400 costumes par sets bahut zyada hain.

### Optimal

Hall theorem se actors ka group S, t costumes khone ke baad tabhi bachta hai jab use fit costumes kam se kam |S| + t hon. To jawab "fit costumes minus group size" ka sabse chhota maan hai. Actor x wale groups ke liye ye x ki un extra copies ki ginti hai jinhe bhi costume mil sake. Sabko ek baar match karo, phir har x ki copies ek ek karke augmenting search se jodo, ab tak ke best par ruk jao aur matching wapas rakh do.

## Code likho

Input padho, `safeLosses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:costumes-lost-at-the-laundry-run]]

Time complexity O(a · t · k), t ≤ b hai aur extra space O(a + b + k) hai.

Aam galti: ek actor ke sabse kam options minus 1 lena. Saanjhe costumes group ko uske members se kamzor banate hain.

**Ek vertex ke aas paas Hall ka margin naapna ho to uski copies banate jao.**
