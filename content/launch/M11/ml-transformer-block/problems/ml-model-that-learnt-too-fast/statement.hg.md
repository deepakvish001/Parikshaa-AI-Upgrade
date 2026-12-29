**`next_word_loss(logits, ids, pad)` theek karo.** Ise model ko **agla word** guess karna sikhana chahiye, par loss lagbhag 0 ho jaata hai jabki model sirf abhi padha word dohraata hai. Saath hi:

- bahut saare chhote letters wale batch me loss ka asli words se koi khaas rishta nahi;
- kuch scores 1000 ke paas hon to loss `nan` print hota hai.

`ids` me `B` letters hain, har ek me `T` word numbers. `logits[b, t]` me wo `V` raw scores hain jo model letter `b` ki jagah `t` par deta hai, `ids[b, 0]` se `ids[b, t]` padhne ke baad. Wahan word `v` ki chance scores ka softmax hai:

$$p_{b,t}(v) = \frac{\exp(\text{logits}_{b,t,v})}{\sum_{u} \exp(\text{logits}_{b,t,u})}$$

Jagah tab **ginti** hai jab uski row me agla word ho aur wo agla word `pad` na ho. Word number `pad` sirf chhote letter ka ant bharta hai. Loss batch ki saari ginne wali jagahon par $-\log p$ (natural log) ka mean hai, jahan $p$ sahi agle word ko di gayi chance hai.

`logits` `(B, T, V)` shape ka float array hai, `ids` `(B, T)` shape ka whole-number array. Loss aur ginne wali jagahon ki ginti return karo. Koi jagah na gine to `0.0` aur `0` return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
