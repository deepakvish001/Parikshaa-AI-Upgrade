## Samasya

**Har sawaal ke liye batao ki match l se aage team ki k-vi jeet kis match me hui.**

```text
Input       Output
5 4         4 -1 1 -1
2 1 2 2 1
2 2 2
1 1 3
2 1 1
3 1 1
```

Team 2 ne matches 1, 3 aur 4 jeete. Sawaal `(2, 2, 2)` match 2 se dekhta hai, jahan uski jeet 3 aur 4 hain, to jawab 4 hai.

## Samasya samjho

- `winner` fixed hai. Sirf sawaal badalte hain.
- Match `l` khud bhi gina jaata hai.
- Jeet kam pade to `-1`.

> **Note:** Ek sawaal loop se aasaan hai. Follow-up hai bahut saare sawaal, aur usse design badal jaata hai.

## Hal tak pahuncho

### Example 1: ek team jiski jeet ke beech gap hai

Ek team ne matches 2, 5, 9 aur 12 jeete. `l = 4` aur `k = 2` ke liye pehla number jo kam se kam 4 hai wo 5 hai. Ek kadam aage 9 hai, to jawab 9. `k = 4` par hum list ke bahar chale jaate hain, to jawab `-1`.

**Kyun ye example?** Isme start dhoondna aur aage kudna do alag steps dikhte hain.

### Brute force

Match `l` se chalo aur team ki jeet gino. Extra memory nahi lagti, par 50000 matches par 30000 sawaal 1.5 billion steps hain.

### Optimal

Memory kharch karke time bachao. Har team ki ek list banao aur har match number uske winner ki list me daalo. Saari lists me milkar `n` numbers hain, aur har list pehle se sorted hai. Sawaal aaye to binary search se pehla number dhoondo jo kam se kam `l` ho, `k - 1` jagah aage jao, aur check karo ki list ke andar ho.

## Code likho

Input padho, `winMatches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:league-kth-win-from-match-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: `l` se bada pehla number dhoondna. Isse match `l` ki apni jeet chhoot jaati hai.

**Trade-off bol kar batao: O(n) zyada memory har sawaal ko O(n) se O(log n) bana deti hai.**
