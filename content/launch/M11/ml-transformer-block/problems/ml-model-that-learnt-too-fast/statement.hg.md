Ek sorting office chhote model ko chitthiyan poori karna sikha raha hai: har jagah par wo ab tak ke shabd padhta hai aur use **agla shabd** batana hota hai. Kuch hi steps mein loss lagbhag 0 ho gaya. Sab khush the, jab tak model ne likhna shuru nahi kiya: wo bas aakhri padha hua shabd dohrata rehta hai.

Starter ka loss function kharab hai. Team ko do chhote sanket aur mile:

- jis batch mein bahut si chhoti chitthiyan hon, uske loss ka asli shabdon se kam hi lena dena hota hai;
- jab kuch scores 1000 ke aas paas hon, tab loss `nan` print hota hai.

Loss aisa hona chahiye. `ids` mein `B` chitthiyan hain, har ek mein `T` shabd numbers. `logits[b, t]` mein wo `V` raw scores hain jo model chitthi `b` ki jagah `t` par deta hai, `ids[b, 0]` se `ids[b, t]` tak padhne ke baad. Wahan shabd `v` ka chance scores ka softmax hai:

$$p_{b,t}(v) = \frac{\exp(\text{logits}_{b,t,v})}{\sum_{u} \exp(\text{logits}_{b,t,u})}$$

Koi jagah tab **gini jaati hai** jab uski row mein agla shabd ho aur wo agla shabd `pad` na ho. Shabd number `pad` sirf chhoti chitthi ka ant bharta hai. Loss un sab jagahon par $-\log p$ (natural log) ka mean hai jo poore batch mein gini jaati hain; $p$ sahi agle shabd ko mila chance hai.

**`next_word_loss(logits, ids, pad)` ko theek karo.** `logits` shape `(B, T, V)` ka float array hai, `ids` shape `(B, T)` ka whole-number array. Loss aur gini gayi jagahon ki sankhya return karo. Koi bhi jagah na gini jaaye to `0.0` aur `0` return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
