Ek railway station apne loudspeaker ki announcements ko text mein badalta hai. Awaaz ko `T` chhote slices mein kaata jaata hai, jinhe **frames** kehte hain. Har frame ke liye model `K` symbols mein se har ek ko ek raw score deta hai; symbols ke number `0` se `K-1` hain. Unmein se ek, `blank`, ka matlab hai "yahan koi letter nahi".

Text aise padha jaata hai:

1. Har frame mein **sabse bade score** wala symbol lo; kai barabar hon to sabse chhota number.
2. **Ek doosre ke bagal** wale frames jinka symbol ek hi ho, ek **run** banate hain. Har run ek symbol hai, chahe kitna bhi lamba ho.
3. `blank` ke runs phenk diye jaate hain. Baaki, isi kram mein, text hain.

Har rakhe gaye symbol ke liye uska number, uske run ka pehla aur aakhri frame (0 se gine, dono shaamil), aur uska **confidence** batao: run ke frames par us symbol ki probability ka seedha mean. Frame $i$ ki probabilities uske scores $s_i$ se aati hain:

$$p_i(k) = \frac{\exp(s_i(k))}{\sum_{j=0}^{K-1} \exp(s_i(j))}$$

**Starter ka program do jagah toota hua hai.** Staff kehta hai: "Do baar bola gaya letter, jaise `Dilli` ke do `l`, ek hi baar aata hai, jabki model ne unke beech gap suna tha. Aur loud recordings par, jahan scores bade hote hain, output bekaar ya `nan` aata hai." Dono galtiyan dhundo aur `read_frames(scores, blank)` ko theek karo.

`scores` shape `(T, K)` ka float array hai. Barabar length ke chaar arrays return karo: symbols, pehle frames, aakhri frames, confidences. Ye sab khaali bhi ho sakte hain. Inputs ko mat badalna.
