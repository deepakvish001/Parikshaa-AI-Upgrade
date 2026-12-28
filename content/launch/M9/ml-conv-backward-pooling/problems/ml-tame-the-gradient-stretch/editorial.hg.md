## Samasya

**Naapo ki layer gradient ko kitna stretch kar sakti hai, us stretch ko clip karo, aur layer ko wapas chhote stencils par lao.**

```text
Input           Output
2               4.00000000
1 1 1 2 1 2 3   2.50000000 0.50000000
3 1             3.00000000
1 1 1 2 1 4 2   3.00000000
2 1             1.64442719 0.69721360
                2.34164079
```

Do jagahon par stencil 3 1 barabar numbers ke liye 4 aur ulte numbers ke liye 2 deta hai. 3 par clip karke ye 3 aur 2 hain, isliye stencil aadha sum aur aadha farq hai: 2.5 aur 0.5.

## Samasya samjho

- $A$ aur $A^\top$ ki singular values ek hi hain, isliye peeche ka sabse bada stretch aage ke sabse bade stretch ke barabar hai.
- Clip kiya stencil poore pattern mein phail jaata hai; kaatne se wo chhota hota hai par poori tarah shaant nahi.
- `after` kati hui layer ka hai aur `bound` se upar ho sakta hai.

> **Note:** Clip aur cut dohrane se stretch bound ke paas aata hai. Wrap-round ki jagah picture ke aas paas zeros hon to waves mein baantna sirf lagbhag sahi hai.

## Hal tak pahuncho

### Example 1: ek channel, 4 jagah, stencil 1 1

Chaar waves ko 2, 1 + i, 0 aur 1 - i milte hain, jinke size 2, 1.414, 0 aur 1.414 hain. Bound 1 ho to pehla 1 banta hai, aur 1 + i badal kar 0.707 + 0.707i.

**Kyun ye example?** Isse dikhta hai ki sirf size clip hota hai; complex plane mein disha wahi rehti hai.

### Brute force

Poore matrix ko decompose karo. 8 channels aur 64 by 72 jagahon par usme 36,864 rows hain.

### Optimal

Shift har wave ko usi ka multiple bana deta hai, isliye layer har wave ko sirf usi par bhejti hai, `O` by `C` ke ek matrix ke saath jo channels milata hai. Stencils ka Fourier transform ye matrices deta hai, ek batch decomposition unhe clip karti hai, aur inverse transform real stencils lautata hai.

## Code likho

Input padho, `calm_layer` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(O · C · n · m · (log(n · m) + min(O, C))) hai aur extra space O(O · C · n · m) hai.

Aam galti: `w` ko `O` rows mein reshape karke decompose karna. Us number mein pattern ka size hai hi nahi, aur wo layer ka stretch nahi hai.

**Jo shift ke saath waisa hi rehta hai, wo waves mein bant jaata hai, aur bade matrix bahut se chhote matrices ban jaate hain.**
