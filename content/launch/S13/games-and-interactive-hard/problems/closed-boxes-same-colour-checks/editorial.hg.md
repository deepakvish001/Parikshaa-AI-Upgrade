## Samasya

**Zyada wale rang ka ek box batao, zyada se zyada q "same ya nahi" sawaalon me.**

```text
Input    Output
6 4      2
RRBRRB
```

Box 1 aur 2 same hain. Box 3 aur 4 alag hain, 5 aur 6 bhi, to dono pairs cancel ho jaate hain. 3 sawaalon ke baad box 1 aur 2 ki dheri bachti hai, limit se ek kam.

## Samasya samjho

- `ask(i, j)` sirf same ya nahi batata hai, rang kabhi nahi.
- Bade rang ka koi bhi box chalega, aur `0` matlab barabari.
- 7 boxes ke liye 4 sawaal milte hain, 6 nahi.

> **Note:** Samples me simple tareeke bhi limit me aa jaate hain. 65535 boxes par tumhare paas n se 16 sawaal kam hain.

## Hal tak pahuncho

### Example 1: saat boxes R R R R B B B

1 aur 2 judte hain, 3 aur 4 judte hain, phir 1 aur 3 judkar 4 ki dheri bante hain. Isme 3 sawaal lage. 5 aur 6 chauthe sawaal se judte hain. Box 7 akela rehta hai. Dheriyon ke sizes 4, 2 aur 1 hain, aur 4, 2 + 1 se zyada hai. To 4 wali dheri majority hai.

**Kyun ye example?** Isse dikhta hai ki aakhri dheriyon ko milaye bina hum kyun ruk sakte hain.

### Brute force

Har box ko box 1 se milao. Ye sahi hai, par jab dono rang lagbhag barabar hon to poore n − 1 sawaal lagte hain, jo q se zyada hain.

### Optimal

Aisi dheriyan rakho jinke boxes pakka ek jaise hain. Same size ki do dheriyon se ek ek box milao. Same nikle to dheriyan jud jaati hain. Nahi to unme dono rang ke barabar boxes hain, to dono ja sakti hain aur majority nahi badalti. Saare sizes do ki powers hain. Jab koi do sizes barabar na hon, to sabse badi dheri me baaki sab se zyada boxes hain, to wahi majority hai; koi dheri na bache to barabari hai. s boxes ki dheri s − 1 sawaal leti hai, aur har nikla hua group bhi. Groups do ki powers hain aur unka jod n hai, to groups kam se kam utne hain jitne n me 1 bits hain. To sawaal zyada se zyada n minus wo ginti hain, jo theek q hai.

## Code likho

Input padho, `majorityBox` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:closed-boxes-same-colour-check-run]]

Time complexity O(n) hai aur extra space O(log n) hai.

Aam galti: alag size ki dheriyan jodna ya cancel karna. Tab kuch bach jaata hai aur bachat khatam ho jaati hai.

**Barabar ko barabar se milao: jis group ko kabhi nahi jodte, wo ek sawaal bachata hai.**
