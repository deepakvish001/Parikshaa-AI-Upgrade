IoU table se decide karo ki detector training se pehle har anchor kya seekhega.

`iou` `(A, G)` hai: row `i` anchor `i`, column `j` car `j`, values 0 se 1.

**Step 1, har anchor ek car chunta hai:** apni row ki sabse badi value (tie: sabse chhota car index). Phir:

- value kam se kam `high`: anchor ko us car ka index;
- value `low` se neeche: `-1` (background);
- warna `-2` (pakka nahi, training se bahar).

**Step 2, har car ek anchor chunti hai:** apne column ki sabse badi value (tie: sabse chhota anchor index). Wo anchor ab is car ko milta hai, step 1 ne jo bhi diya ho. Exceptions:

- jis car ki sabse badi value 0 ho wo kuch nahi leti;
- kai cars ek hi anchor lein to wo sabse zyada overlap wali car ko jaata hai (tie: sabse chhota car index). Baaki cars doosra anchor nahi dhoondhti.

**`match_anchors(iou, low, high)` likho.** Do integer arrays return karo: har anchor ka result (`A` numbers) aur end mein har car ke paas kitne anchors (`G` numbers). Koi car na ho (`G = 0`) to har anchor background aur doosra array khaali. `iou` ko mat badalna.
