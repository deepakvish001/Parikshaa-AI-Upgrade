0 se 1 tak ke risk scores ke liye sabse sasti alarm line chuno: transfer tab roka jaata hai jab uska score line ke **barabar ya zyada** ho.

Jo fraud na ruke uska kharcha `miss` rupees. Jo imaandaar transfer ruke uska kharcha `noise` rupees.

$$\text{cost}(line) = \text{miss} \cdot \#\{\text{fraud},\ s < line\} + \text{noise} \cdot \#\{\text{honest},\ s \ge line\}$$

**`cheapest_line(scores, fraud, miss, noise)` likho.** `scores` 1-D float array hai aur `fraud` 0 aur 1 ka 1-D array. Line koi ek score hai, ya `2.0`, jo kuch nahi rokti. **Sabse kam cost wali line aur wo cost return karo.** Kai lines ka kharcha barabar ho to unme **sabse badi** return karo. Inputs mat badalna. Ek case mein 50000 transfers ho sakte hain, isliye function tez hona chahiye.
