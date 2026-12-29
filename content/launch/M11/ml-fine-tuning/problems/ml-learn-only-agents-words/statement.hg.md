**Galti dhoondo aur `agent_loss(logits, tokens, by_agent)` theek karo.** Help desk language model ko agent ki tarah bolna sikhata hai, customer ki tarah nahi, isliye loss me sirf agent ke words ginte hain.

`tokens` ki shape `(B, T)` hai: `B` baat-cheet, har ek me `T` words. `by_agent` usi shape ka hai aur jahan word agent ne bola wahan 1, baaki 0. `logits` ki shape `(B, T, V)` hai: `logits[b, t]` wo `V` scores hain jo model ne baat `b` ke words `0` se `t` padhne ke baad diye, yaani **agle** word ka andaaza. Scores ka softmax probabilities deta hai:

$$p_{b,t}(v) = \frac{\exp(\text{logits}_{b,t,v})}{\sum_{u} \exp(\text{logits}_{b,t,u})}$$

Ek word ka loss us probability ka minus natural log hai jo use **padhne se pehle** mili. Batch ka loss **saari baat-cheet ke saare agent words** par iska mean hai. Baat ke pehle word se pehle koi andaaza nahi, isliye wo kabhi nahi ginta, chahe kisne bhi bola ho. Koi word na gine to loss 0 hai.

Starter chalta hai, par numbers ajeeb hain:

- jo model sirf abhi padha word dohrata hai use lagbhag 0 loss milta hai;
- customers lambe messages likhein to loss girta hai, jabki model agent ke words behtar guess nahi karta.

Ise upar bataya loss return karna chahiye. Inputs ko mat badalna.
