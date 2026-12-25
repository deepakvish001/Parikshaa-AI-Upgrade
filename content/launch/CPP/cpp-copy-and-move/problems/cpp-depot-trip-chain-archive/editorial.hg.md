## Samasya

**Nodes ki chain ki owner class kaise likhein ki copies independent hon, moves muft hon aur kuch leak na ho?**

```text
Input   Output
2 5     1 7 7 1 1
1 1 7   2 7 10 2 2
1 1 3   2 7 10 4 4
3 2 1   2 7 10 4 4
4 1 1   0 -1 0 4 4
6 2     end 0
```

Board 1 ko do nodes milte hain. Board 2 par copy do aur banata hai, to `alive` aur `made` 4 hain. Self move kuch nahi badalta, aur board 2 ko archive mein move karna sirf pointers deta hai.

## Samasya samjho

- `alive` leaks dikhata hai; `made` wo copies dikhata hai jo move honi chahiye thi.
- Move ke baad source sach mein khaali chain ho: length 0 aur koi node nahi.

> **Note:** archive ek vector hai, isliye bada hote waqt wo khud tumhari chains ko move ya copy karta hai.

## Hal tak pahuncho

### Example 1: ek move aur ek reuse

Board 1 par stops 5 aur 6 hain. Use board 2 par move karo: board 2 ab unhi do nodes ko point karta hai, aur board 1 ke head, tail aur length saaf hain. Board 1 mein stop 9 add karo: ek node ki nayi chain. `alive` 3 hai aur `made` 3.

**Kyun ye example?** source mein bhooli hui length ya tail isi reuse mein dikhti hai.

### Brute force

Chain jab bhi haath badle to poori copy banao aur source delete kar do. Stops sahi aate hain, par har copy nodes banata hai, to `made` bahut zyada ho jaata hai.

### Optimal

`head`, `tail` aur `len` rakho. Ek helper loop mein saare nodes destroy karta hai, ek doosri chain ki copy jodta hai, ek teeno members le kar source saaf karta hai. Paanchon special members inhi ki chhoti calls hain. Dono assignments pehle check karte hain ki source koi aur object hai. Move constructor aur move assignment `noexcept` hain, isliye bada hota vector chains ko copy ki jagah move karta hai.

## Code likho

Ek `TripChain` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * L) hai aur extra space O(total nodes) hai.

Aam galti: `noexcept` chhod dena: har stop sahi aata hai, phir bhi archive har baar badhne par naye nodes banata hai.

**Owner ho to paanchon tay karo: ek destroy, do copy, do move.**
