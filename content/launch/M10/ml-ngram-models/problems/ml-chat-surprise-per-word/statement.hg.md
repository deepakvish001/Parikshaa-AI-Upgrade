Ek keyboard ke paas agle shabd ki probabilities ki table hai. Nayi chats par hum jaanna chahte hain ki wo har shabd par, average mein, kitna chaunkta hai. Starter mein iska program hai, par uske numbers par bharosa nahi kar sakte:

- lambi chats par wo `inf` kehta hai, jabki koi probability 0 nahi hai;
- khaali message par wo crash hota hai ya bekaar number deta hai;
- jo model message ke khatam hone ki ummeed lagbhag kabhi nahi rakhta, use iski koi saza nahi milti;
- ek chhota ajeeb message result ko utna hi badalta hai jitna ek bahut lamba message.

`P` ki shape `(V + 1, V + 1)` hai. Rows `0` se `V - 1` shabd hain aur row `V` message ki shuruaat hai. Columns `0` se `V - 1` agla shabd hain aur column `V` message ka ant hai. To message `4 2` teen probabilities leta hai: `P[V, 4]`, `P[4, 2]` aur `P[2, V]`. Khaali message ek leta hai, `P[V, V]`.

Maan lo $p_1, \dots, p_M$ **saare** messages ki milakar li gayi probabilities hain: $M$ shabdon ki ginti plus messages ki ginti hai. Har shabd ka surprise, bits mein, aur perplexity hain

$$H = -\frac{1}{M} \sum_{i=1}^{M} \log_2 p_i \qquad \text{and} \qquad 2^{H}$$

Agar li gayi koi bhi $p_i$ 0 hai, to dono infinity hain.

**`chat_surprise(P, words, lengths)` ko theek karo.** `words` 1-D int array hai jismein saare messages ke shabd ek ke baad ek hain, `lengths` 1-D int array hai jismein har message ke shabdon ki ginti hai. $H$ aur $2^H$ do floats return karo. `P` ko jaisa diya hai waisa hi lo. Poori body dobara likh sakte ho.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
