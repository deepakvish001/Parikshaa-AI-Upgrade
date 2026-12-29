Tuition company har raat kuch sau chhote likhit jawab model se check karati hai. Aaj har jawab apni alag call mein jaata hai, aur har call mein wahi lambi marking instructions hoti hain. Academic head kehte hain, "Instructions ka paisa hum chaar sau baar dete hain." Tum ek call mein kai jawab bhejoge: ek bundle.

**`pack(answers, head, max_input, each_out, max_output)` likho.** `answers` `[id, tokens]` ki list hai, usi kram mein jisme jawab jama hue. Bundle ko do limits maanni hain:

- **input**: instructions ke `head` tokens, ek baar, aur uske jawabon ke tokens, milakar zyada se zyada `max_input`;
- **output**: model har jawab ke liye `each_out` tokens tak marks likhta hai, sab milakar zyada se zyada `max_output`. Is limit ke baad reply kat jaati hai aur aakhri bachchon ko marks nahi milte.

Jawabon ko kram se lo aur har ek ko khule bundle mein daalo. Na aaye to wo bundle band karo aur is jawab se naya kholo. Do tarah ke jawab kabhi nahi bheje jaate aur khule bundle ko **band nahi karte**:

- `tokens` 0 hai: khaali sheet;
- jawab itna lamba hai ki akele bundle mein bhi nahi aata: use teacher check karega.

Ek dict return karo: `bundles`, IDs ki lists ki list; `blank` aur `teacher`, IDs ki lists; aur `saved`, har bheje gaye jawab ki alag call ke mukable bache hue input tokens. Sab kuch `answers` ke kram mein rahe.
