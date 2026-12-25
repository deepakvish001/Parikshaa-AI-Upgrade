Ek jyotishi shubh din ek formula se nikaalta hai jisme whole numbers aur teen operations hain: `+`, `*` aur `^` (power). Result itna bada ho sakta hai ki likha na ja sake, isliye use bas uska remainder modulo `m` chahiye, yani uske chakra ke dino ki ginti se bhaag ka shesh.

Formula **postfix** order me diya hai, `n` tokens ki list ke roop me. Tokens ko left se right padho aur ek stack rakho:

- number stack par daal do;
- operation upar ki value `y` nikaalta hai, phir agli value `x`, aur `x + y`, `x * y` ya `x^y` stack par daalta hai.

Aakhir me stack me ek value bachti hai, wahi formula ki value hai.

**Formula ki value modulo `m` batao.** Saare steps exact whole numbers se hote hain; sirf final result chhota kiya jaata hai.

Function `almanacValue(m, tokens)` likho (Python aur C me: `almanac_value`) jo ye remainder lautaye.
