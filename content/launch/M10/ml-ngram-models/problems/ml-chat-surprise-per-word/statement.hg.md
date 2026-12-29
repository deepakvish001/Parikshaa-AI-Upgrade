Us function ko theek karo jo naapta hai ki agle shabd wala model nayi chats ke har shabd par, average me, kitna chaunkta hai. Starter ke numbers galat hain:

- lambi chats par wo `inf` kehta hai, jabki koi probability 0 nahi hai;
- khaali message par wo crash hota hai ya bekaar number deta hai;
- jo model message ke khatam hone ki ummeed lagbhag kabhi nahi rakhta, use koi saza nahi milti;
- ek chhota ajeeb message result ko utna hi badalta hai jitna ek bahut lamba message.

`P` ki shape `(V + 1, V + 1)` hai. Rows `0` se `V - 1` shabd hain aur row `V` message ki shuruaat hai. Columns `0` se `V - 1` agla shabd hain aur column `V` message ka ant hai. To message `4 2` teen probabilities leta hai: `P[V, 4]`, `P[4, 2]` aur `P[2, V]`. Khaali message ek leta hai, `P[V, V]`.

$p_1, \dots, p_M$ **saare** messages ki milakar li gayi probabilities hain: $M$ shabdon ki ginti plus messages ki ginti hai. Har shabd ka surprise, bits me, aur perplexity hain

$$H = -\frac{1}{M} \sum_{i=1}^{M} \log_2 p_i \qquad \text{and} \qquad 2^{H}$$

Agar li gayi koi bhi $p_i$ 0 hai, to dono infinity hain.

**`chat_surprise(P, words, lengths)` ko theek karo.** `words` 1-D int array hai jisme saare messages ke shabd ek ke baad ek hain. `lengths` 1-D int array hai jisme har message ke shabdon ki ginti hai. $H$ aur $2^H$ do floats return karo. `P` jaisa diya hai waisa hi lo. Poori body dobara likh sakte ho.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
