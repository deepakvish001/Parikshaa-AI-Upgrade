Zila essay contest mein `n` essays aate hain. Jury ko lagta hai ki kuch essays thode words badal kar copy kiye gaye hain. Har essay **word numbers** ki list hai; ek word ek se zyada baar ho sakta hai.

1. Ek essay mein har word ek baar ginta hai, chahe kitni baar likha ho.
2. Jo word `common` se zyada essays mein ho wo kuch nahi batata. Use har essay se hata diya jaata hai.
3. Do essays **alike** hain jab bache hue words mein, dono ke saanjhe words un words ke kam se kam `num / den` hon jo dono mein se kisi ek mein bhi hain. Jis essay mein koi word nahi bacha wo kisi ke alike nahi hai.
4. Alike essays ek group mein hain, aur wo essays bhi jo alike essays ki chain se jude hon.

**`copied_essays(essays, num, den, common)` likho.** `essays` `n` 1-D whole number arrays ki list hai, sabki lambai ek jaisi nahi. Teen whole numbers return karo: alike pairs ki ginti, kam se kam do essays wale groups ki ginti, aur aise sabse bade group ka size, ya 0 jab koi group na ho.

Essays itne ho sakte hain ki har ek ko har ek se milana bahut der lagayega.
