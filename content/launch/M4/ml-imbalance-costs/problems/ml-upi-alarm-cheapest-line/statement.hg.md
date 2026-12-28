Ek payment app har transfer ko 0 se 1 tak ka **risk score** deta hai. Ek hafte baad team ko pata chal jaata hai ki kaunse transfer sach mein fraud the. Ab unhe ek alarm line chahiye: jis transfer ka score line ke **barabar ya zyada** ho, wo rok diya jaata hai.

Jo fraud nahi ruka, uska nuksaan `miss` rupaye hai. Jo sahi transfer ruk gaya, uska nuksaan `noise` rupaye hai.

$$\text{cost}(line) = \text{miss} \cdot \#\{\text{fraud},\ s < line\} + \text{noise} \cdot \#\{\text{honest},\ s \ge line\}$$

**`cheapest_line(scores, fraud, miss, noise)` likho.** `scores` 1-D float array hai aur `fraud` 0 aur 1 ka 1-D array. Line in scores mein se koi ek hai, ya `2.0`, jo kuch nahi rokti. Sabse kam cost wali line aur wo cost return karo. Agar kai lines ki cost barabar ho, to unmein se **sabse badi** return karo. Inputs ko mat badalna. Ek case mein 50000 transfer ho sakte hain, isliye function tez hona chahiye.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
