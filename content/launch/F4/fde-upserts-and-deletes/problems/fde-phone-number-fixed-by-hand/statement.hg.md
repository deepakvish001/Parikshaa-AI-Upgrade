Ek staffing agency mareezon ke ghar nurses bhejti hai. Unka purana system har raat har nurse ka record deta hai. Din mein desk hamare app mein records theek karta hai: galat phone number, naya address. Har raat purana system galat number wapas rakh deta tha, aur Monday ko desk ne hamara app chalana band kar diya.

Har nurse ke hum do records rakhte hain, dono mein wahi fields: `shown`, jo app dikhata hai aur desk badal sakta hai, aur `last`, jo purane system ne pichhli baar bheja tha. Field **edited** hai jab `shown` aur `last` alag hon.

**`sync(nurse, sent)` likho.** `nurse` hai `{"shown": {...}, "last": {...}}`, aur `sent` aaj raat ka record hai, phir wahi fields. Har field ke liye:

- edited nahi: `shown` `sent` ki value le leta hai;
- edited: `shown` desk ki value rakhta hai;
- dono mein `last` ab `sent` ki value ban jaata hai.

Edited field **conflict** bhi hai, jab purane system ne aaj raat kuch naya bheja ho (`sent` aaj raat se pehle wale `last` se alag ho) aur ye nayi value wo na ho jo desk ne type ki. Har conflict par desk ko ek note jaata hai, aur kal wahi note phir nahi aana chahiye.

`nurse` ko hi badlo, aur conflict wale fields ke naamon ki list return karo, kram koi bhi.
