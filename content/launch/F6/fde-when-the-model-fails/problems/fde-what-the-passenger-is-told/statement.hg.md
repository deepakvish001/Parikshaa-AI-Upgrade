Ek chat message ke events se ek chhota note banao jisme **sirf wahi ho jo events saabit karte hain**.

Airline ki chat ne ek passenger se kaha "I have sent your bag to the hotel". Wo call time out hui thi, aur kisi ko pata nahi tha ki kaam hua ya nahi.

**`honest_note(events, now)` likho.** `events` mein kram se wo sab hai jo app ne ek message ke liye kiya. **Lines ki list return karo**, spelling bilkul neeche jaisi.

**Pehle jawab.** Sirf **aakhri** event gina jaata hai jiska `"kind": "answer"` ho. Uska `"from"` tay karta hai:

- `"model"`: koi line nahi.
- `"saved"`: `This answer was saved AGE ago. It may have changed.` Umar hai `now` minus event ka `"saved_at"`, dono minutes mein.
- `"rules"`: `Our assistant is not working. This is a general answer.`
- Koi answer event nahi: `I could not answer your question.`

60 minute se kam ho to `AGE` minutes mein hai, warna poore ghanton mein, neeche round karke: `0 minutes`, `1 minute`, `59 minutes`, `1 hour`, `5 hours`.

**Phir har action ke liye ek line**, us kram mein jisme unke naam pehli baar aate hain. `"kind": "action"` wale event mein `"name"` aur `"result"` hota hai: `"ok"`, `"failed"` ya `"no_reply"`. Action ki saari tries dekho:

- Kam se kam ek `"ok"`: `Done: NAME. Reference REF.` jisme uski pehli `"ok"` try ka `"ref"` ho. Us try mein `"ref"` na ho to: `Done: NAME.`
- Koi `"ok"` nahi, par kam se kam ek `"no_reply"`: `Not sure: NAME. A person will check.`
- Sab `"failed"`: `Not done: NAME. Please call the bag desk.`
