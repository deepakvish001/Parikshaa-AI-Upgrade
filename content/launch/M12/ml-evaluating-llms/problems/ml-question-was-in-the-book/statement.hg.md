Ek cab app ka chat helper test mein bahut achha karta hai. Par ho sakta hai ki test ke kuch sawaal unhi pages mein the jinpar wo train hua. Tab score yaad-dasht dikhata hai, hunar nahi.

Saara text word numbers mein diya hai, ek lambi row mein:

- `text`: saare training pages ke words, ek page ke baad doosra; `page`: har word ka page, jo kabhi ghatta nahi;
- `asks`: saare sawaalon ke words, ek ke baad ek; `owner`: har word ka sawaal, `0, 0, ..., 1, 1, ...`;
- `right`: har sawaal ke liye 1 agar helper ne achha jawab diya, warna 0.

**Run** matlab **ek hi** sawaal ke andar saath saath khade `n` words. Run **known** hai agar wahi `n` words, usi order mein, **ek hi** page ke andar saath saath khade hon. Sawaal ka word **covered** hai agar wo kam se kam ek known run mein hai. Sawaal ka share hai

$$\text{share} = \frac{\text{covered words}}{\text{all words of the question}}$$

Jis sawaal mein `n` se kam words hain, usmein koi run nahi, isliye uska share 0 hai. Sawaal **dirty** hai jab uska share kam se kam `line` percent ho, warna clean hai. Ise poore numbers mein jaancho, `100 · covered ≥ line · all words`, taaki line ke barabar share hamesha gina jaaye.

**`seen_before(text, page, asks, owner, right, n, line)` likho.** Shares ka array return karo, phir **clean** sawaalon ka wo hissa jiska jawab achha tha, phir wahi **dirty** sawaalon ke liye. Jis group mein koi sawaal nahi, uske liye `-1` return karo. Inputs ko mat badalna.
