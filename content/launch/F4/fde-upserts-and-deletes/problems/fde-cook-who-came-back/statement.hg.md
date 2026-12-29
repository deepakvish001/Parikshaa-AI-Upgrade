Ek staffing agency hostel ke kitchens mein cooks bhejti hai. Ek cook ne kaam chhoda to hamare app ne uska record delete kar diya. December mein hostel ke auditor ne October ki duty sheet kholi, aur chalis dinners ke saamne koi naam nahi tha. January mein wahi cook wapas aayi, aur app use jaanta hi nahi tha.

Sabka record hamesha rakho. **Class `WorkerBook` likho**, jismein paanch methods hon:

- `joined(code, name)`: worker ab se agency ke liye kaam karta hai, is `name` se. Code pehle kabhi na dekha ho to `"new"` return karo, worker chhod chuka tha to `"back"`, aur pehle se kaam kar raha ho to `"known"` (naam tab bhi update hota hai).
- `left(code, day)`: worker ne `day` ko kaam chhoda. `True` return karo. Worker pehle hi chhod chuka ho, ya code kabhi dekha na ho, to kuch mat badlo aur `False` return karo.
- `working()`: jo abhi kaam kar rahe hain un sabke codes, sorted list mein.
- `name_of(code)`: aakhri naam jo hum jaante hain, **chhod chuke worker ka bhi**; kabhi na dekhe code ke liye `None`.
- `left_on(code)`: jis din worker ne chhoda; worker abhi kaam kar raha ho ya code kabhi dekha na ho to `None`.

Office kabhi kabhi ek hi message do baar bhejta hai. Pehle `left` ka din hi sahi din hai.
