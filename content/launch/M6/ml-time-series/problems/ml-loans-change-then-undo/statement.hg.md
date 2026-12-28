Ek library kuch dinon par zyada kitabein deti hai aur kuch par kam, aur har hafte thodi zyada. Aisi series ka andaaza tab aasaan hota hai jab ye hafte ki lay aur lagataar badhat nikaal di jaaye.

$y_t$ din $t$ ke loans hain, din 0 se shuru, aur $m$ lay ki lambai hai, jise `season` kehte hain. Pehle har din ko ek season pehle ke usi din se milao. Phir us gap ko ek din pehle ke gap se milao:

$$g_t = y_t - y_{t-m} \quad (t \ge m)$$

$$c_t = g_t - g_{t-1} \quad (t \ge m + 1)$$

Kisi ne $c$ ki agli values ka andaaza pehle hi laga liya hai: `coming[0]` aakhri jaane hue din ke baad wale din ka andaaza hai, `coming[1]` uske agle din ka, aur aise hi aage. Inhe koi loans ki tarah nahi padh sakta, isliye inhe wapas badalna hai.

**`change_and_back(loans, season, coming)` likho.** `loans` `n` poore numbers ka 1-D array hai aur `coming` 1-D float array. Do 1-D float arrays return karo:

1. jaane hue dinon ki saari $c_t$ values, kram mein (jab `n` barabar `season + 1` ho to koi nahi);
2. aane wale dinon ke loans, aise ki lambi series par upar ke do kadam karne par theek `coming` wale badlaav milen.

Aane wala din ek season se zyada aage ho sakta hai. Tab usse ek season pehle ka din bhi aane wala din hai, aur uski value wahi hai jo tumne nikali. Round mat karo, negative values ko mat kaato, aur inputs ko mat badalna.
