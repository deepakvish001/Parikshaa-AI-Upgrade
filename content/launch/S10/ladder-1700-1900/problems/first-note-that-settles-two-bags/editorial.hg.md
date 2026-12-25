## Samasya

**Har jodi ke liye wo pehla note batao jo tay karta hai ki dono bags ek belt par hain ya nahi, aur kya tay hota hai.**

```text
Input   Output
5 3 3   3 O
1 2 O   3 S
3 4 S   -1
1 3 O
1 4
2 4
1 5
```

Note 1, 1 aur 2 ko opposite rakhta hai, note 2, 3 aur 4 ko saath, aur note 3, 1 aur 3 ko opposite. Bags 1 aur 4 note 3 ke baad hi judte hain, aur opposite hain.

## Samasya samjho

- Do bags tab tay hote hain jab use hue notes ki chain unhe jodti hai.
- Use hua note do alag groups jodta hai, to use hue notes kabhi cycle nahi banate.
- Chain par letter `O` hai jab usme `O` steps ki ginti odd ho.

> **Note:** Ignore hua note kuch nahi badalta, contradiction ho tab bhi.

## Hal tak pahuncho

### Example 1: jodi jo jaldi milti hai

Notes: 1 aur 2 opposite, 3 aur 4 same, 2 aur 3 same. Bags 1 aur 2 note 1 par `O` ke saath tay ho jaate hain aur waise hi rehte hain. Bags 1 aur 4 ko note 3 chahiye: chain 1, 2, 3, 4 me ek `O` hai, to jawab note 3, `O`.

**Kyun ye example?** Group baad me badhta hai, par bags 1 aur 2 ka jawab nahi badalta.

### Brute force

Har sawaal ke liye notes dobara chalao aur groups repaint karo. Ye kam se kam `q · m` steps hai, yahan lagbhag ek billion.

### Optimal

Union-find forest rakho. Chhote group ko bade root ke neeche jodo aur path kabhi compress mat karo, to gehraai `log n` se zyada nahi hoti. Link par note number aur flip bit rakho, aisi ki note sach rahe. Upar wale links hamesha naye hote hain. x aur y ke judne ka pehla pal unke tree path ka sabse bada number hai. Jis sire ka link purana hai us se chadho jab tak dono mil na jayein, aur flips jodte jao.

## Code likho

Input padho, `firstKnown` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:first-note-that-settles-two-ba-run]]

Time complexity O((m + q) log n) hai aur extra space O(n) hai.

Aam galti: path compress karna, jisse times kho jaate hain, ya note ka letter seedhe roots par laga dena.

**Union-find ki history chahiye to tree rakho: sirf union by size use shallow rakhta hai.**
