Ek help desk purani baat-cheet par language model train karta hai. Model baat-cheet ko left se padhta hai aur har word ke baad apni list ke har word ko ek score deta hai: ye **agle** word ka andaaza hai. Use agent ki tarah bolna seekhna hai, customer ki tarah nahi, isliye loss mein sirf agent ke words gine jaate hain.

`tokens` ki shape `(B, T)` hai: `B` talks, har ek mein `T` words. `by_agent` ki shape bhi wahi hai; jahan word agent ne bola wahan 1, baaki jagah 0. `logits` ki shape `(B, T, V)` hai: `logits[b, t]` wo `V` scores hain jo model talk `b` ke words `0` se `t` tak padhne ke baad deta hai. Scores ka softmax probabilities deta hai:

$$p_{b,t}(v) = \frac{\exp(\text{logits}_{b,t,v})}{\sum_{u} \exp(\text{logits}_{b,t,u})}$$

Ek word ka loss us probability ka minus natural log hai jo use **padhe jaane se pehle** mili thi. Batch ka loss iska mean hai, **saare talks ke saare agent words par ek saath**. Talk ke pehle word se pehle koi andaaza nahi hota, isliye wo kabhi nahi gina jaata, chahe kisi ne bhi bola ho. Agar koi word nahi gina jaata, to loss 0 hai.

Starter ka program chalta hai, par uske numbers ajeeb hain:

- Jo model sirf abhi padha hua word dohraata hai, uska loss lagbhag 0 aata hai.
- Customers lambe messages likhein to loss girta hai, jabki model agent ke words pehle se behtar nahi pehchaanta.

**Galti dhoondho aur `agent_loss(logits, tokens, by_agent)` ko theek karo** taaki wo upar bataya hua loss return kare. Inputs ko mat badalna.
