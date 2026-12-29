Wo test sawaal pakdo jo training pages me pehle se the (contamination), aur clean aur dirty sawaalon par model ka score compare karo.

Saara text word numbers me hai, ek lambi row me:

- `text`: saare training pages ke words, ek page ke baad doosra; `page`: har word ka page, kabhi nahi girta;
- `asks`: saare sawaalon ke words ek ke baad ek; `owner`: har word ka sawaal, `0, 0, ..., 1, 1, ...`;
- `right`: har sawaal ka jawab achha diya to 1, warna 0.

**Run** **ek** sawaal ke andar saath saath khade `n` words hain. Run **known** hai agar wahi `n` words, usi order me, **ek** page ke andar saath saath hon. Sawaal ka word **covered** hai agar kam se kam ek known run me ho. Sawaal ka share hai

$$\text{share} = \frac{\text{covered words}}{\text{all words of the question}}$$

`n` se kam words wale sawaal me koi run nahi, to share 0. Sawaal **dirty** hai jab share kam se kam `line` percent ho, warna clean. Ise whole numbers me test karo, `100 · covered ≥ line · all words`, taaki line ke barabar share hamesha gine.

**`seen_before(text, page, asks, owner, right, n, line)` likho.** Shares ka array, phir **clean** sawaalon ka achhe jawab wala hissa, phir **dirty** ka return karo. Kisi group me koi sawaal na ho to `-1`. Inputs ko mat badalna.
