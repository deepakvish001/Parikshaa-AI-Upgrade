## Samasya

**Words ko tay width ki lines me todo aur diye niyam se dots lagao.**

```text
Input                                       Output
9 12                                        the..mess.is
the mess is now shut on friday night only   now.shut..on
                                            friday.night
                                            only........
```

Pehli line "the", "mess" aur "is" leti hai. Agla word use zyada lamba kar deta. Baaki lines bhi isi tarah bharti hain, sirf dots ke niyam alag hain.

## Samasya samjho

- Line me utne words aate hain jitne unke beech ek-ek dot ke saath fit hon.
- Line numbers 1 se shuru hote hain, aur extra dots ki taraf unpar nirbhar hai.
- Aakhri line kabhi stretch nahi hoti, chahe usme kai words hon.

> **Note:** Niyam ka order zaroori hai: pehle aakhri line check karo, phir ek word wali.

## Hal tak pahuncho

### Example 1: even line par teen gaps

Maan lo ek even line me chaar words, 3 gaps aur kul 8 dots hain. Har gap ko 2 dots milte hain aur 2 bachte hain. Line even hai, to dono sabse daayein gaps ko wo milte hain, yani gaps 2, 3 aur 3.

**Kyun ye example?** Isse dikhta hai ki bache dots ek saath daayein taraf jaate hain aur unki ginti wahi rehti hai.

### Brute force

Words jodkar dekho ki fit hote hain ya nahi, aur bache dots gaps ko ek-ek karke do. Ispar bharosa karna aasaan hai aur yahan kaafi tez bhi hai, par ye kai temporary strings banata hai.

### Optimal

Words par ek baar chalo. Har line ke liye uski abhi tak ki length rakho aur agla word tab tak lo jab tak length plus 1 plus uska size width ke andar ho. Words tay hone par dots ki ginti width minus letters hai. Gaps se bhaag do: quotient har gap ko milta hai aur remainder utne gaps ko ek zyada. Line number dekhkar wo gaps baayein ya daayein se chuno.

## Code likho

Input padho, `formatNotice` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:notice-board-dot-lines-run]]

Time complexity O(n + total output) hai aur extra space O(total output) hai.

Aam galti: ek word wali line ko baaki jaisa maanna aur zero gaps se divide karna.

**Pehle tay karo ki line par kaun se words hain, phir us line ko alag se format karo.**
