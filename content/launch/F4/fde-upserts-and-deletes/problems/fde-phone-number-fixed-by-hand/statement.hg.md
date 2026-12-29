**`sync(nurse, sent)` likho**: purane system ka aaj raat ka record nurse ke record mein laao, par desk ne jo haath se theek kiya hai use bachao.

Ek staffing agency ka desk din mein hamare app mein galat phone number theek karta hai. Har raat purana system galat number wapas rakh deta tha.

- `nurse` hai `{"shown": {...}, "last": {...}}`: `shown` jo app dikhata hai aur desk badal sakta hai, `last` jo purane system ne pichhli baar bheja tha.
- `sent` aaj raat ka record hai. Teeno mein wahi fields hain.

Field **edited** hai jab `shown` aur `last` alag hon. Har field ke liye:

- edited nahi: `shown` `sent` ki value le leta hai;
- edited: `shown` desk ki value rakhta hai;
- dono mein `last` ab `sent` ki value ban jaata hai.

Edited field **conflict** bhi hai jab `sent` aaj raat se pehle wale `last` se alag ho, aur wo value na ho jo desk ne type ki. Har conflict par desk ko ek note jaata hai, aur kal wahi note phir nahi aana chahiye.

`nurse` ko hi badlo. **Conflict wale fields ke naamon ki list return karo**, kram koi bhi.
