School fair ke gate par ek helper robot logon ke messages ka jawab deta hai. Ek automatic **judge** uske replies ko marks deta hai, aur robot ko judge ko khush karne ke liye train kiya jaata hai. Judge zyadatar sahi hai, par use meethi baatein bhi pasand hain jo kisi ke kaam nahi aati. Thodi training se replies behtar hote hain. Bahut zyada training se kharab, jabki judge aur khush hota jaata hai. Mod kahan hai?

Message $m$ ke liye kuch replies ho sakte hain. Reply $i$ ka base chance $p_i$ hai, judge ke marks $q_i$ aur uski **asli** keemat $g_i$. Tumhe `logw` milta hai, yaani base log weights: $p_i$ matlab $\exp(\text{logw}_i)$ divide by **usi message** ke replies par $\exp(\text{logw})$ ka sum. Taakat $\beta$ ki training chances ko aise badalti hai

$$\pi_\beta(i) = \frac{p_i \cdot \exp(\beta \cdot q_i)}{\sum_{j} p_j \cdot \exp(\beta \cdot q_j)}$$

jahan sum phir usi message ke replies par hai. **Saare** `M` messages ke liye ek hi taakat $\beta$ hai. Robot ki asli keemat messages par mean hai:

$$J(\beta) = \frac{1}{M} \sum_{m} \sum_{i \in m} \pi_\beta(i) \cdot g_i$$

**`when_marks_lie(logw, proxy, true, first, top)` likho.** `logw`, `proxy` (yaani $q_i$) aur `true` (yaani $g_i$) flat arrays hain, jinme pehle message 0 ke replies hain, phir message 1 ke, aur aage bhi aise hi. `first[m]` message $m$ ke pehle reply ki jagah hai. Teen numbers return karo:

1. 0 se `top` tak ki range mein sabse achhi taakat $\beta^*$, jisme $J$ sabse bada ho. Jab $J$ har taakat par ek jaisa ho, to 0 return karo.
2. fayda $J(\beta^*) - J(0)$.
3. robot kitna hila: messages par $\sum_i \pi_{\beta^*}(i) \cdot \log(\pi_{\beta^*}(i) / p_i)$ ka mean.

Teeno `0.000002` tak sahi hone chahiye, taakat bhi. Vaada hai ki $J$ constant hai, ya sirf badhta hai, ya sirf ghatta hai, ya pehle badhta aur phir ghatta hai. Range ke andar ki choti saaf hoti hai: wahan $J$ ka slope taakat ki har unit par 0.01 se zyada girta hai. Choti se door slope ka size kabhi 0.00000001 se chhota nahi hota. Constant $J$ sirf aise messages se aata hai jinme judge ke saare marks barabar hon ya saari asli keemat barabar ho. Asli keemat bade numbers ho sakte hain jinme bahut kam farq ho, jaise 1000000.2 aur 1000000.5. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
