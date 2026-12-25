A hostel warden writes names on a small attendance board. To save space she may hide any stretches of letters. Each hidden stretch is replaced by **its length**. Two hidden stretches never touch: at least one kept letter stands between them. So `ab` can be written `ab`, `a1`, `1b` or `2`, but never `11`.

**List every short form of `word`, each exactly once.** Keeping all letters is also a short form.

Order the forms by looking at the word from left to right. At the first position where two forms differ, the form that **keeps** that letter comes before the form that hides it.

Write the function `shortForms(word)` (in Python and C: `short_forms`) that returns the list of forms.
