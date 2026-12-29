**`read_frames(scores, blank)` theek karo.** Ye station announcement ke frame scores ko text banata hai, aur do jagah toota hai: "Do baar bola gaya letter, jaise `Dilli` ke do `l`, ek hi baar aata hai, jabki model ne beech me gap suna tha. Aur tez recordings par, jahan scores bade hain, output bekaar ya `nan` aata hai."

Har **frame** (awaaz ka chhota slice) me `0` se `K-1` number wale `K` symbols me se har ek ka ek raw score hai. Unme se `blank` ka matlab hai "yahan koi letter nahi". Text aise padha jaata hai:

1. Har frame me **sabse bade score** wala symbol lo; kai barabar hon to sabse chhota number.
2. **Saath saath** ke ek jaise symbol wale frames ek **run** banate hain. Har run ek symbol hai, chahe kitna bhi lamba ho.
3. `blank` ke runs phenk do. Baaki, order me, text hain.

Har rakhe gaye symbol ka number, uske run ka pehla aur aakhri frame (0 se gine, dono shamil), aur uska **confidence** batao: run ke frames par us symbol ki probability ka saada mean. Frame $i$ ki probabilities uske scores $s_i$ se aati hain:

$$p_i(k) = \frac{\exp(s_i(k))}{\sum_{j=0}^{K-1} \exp(s_i(j))}$$

`scores` `(T, K)` shape ka float array hai. **Same length ke chaar arrays return karo:** symbols, pehle frames, aakhri frames, confidences. Sab khaali bhi ho sakte hain. Inputs ko mat badalna.
