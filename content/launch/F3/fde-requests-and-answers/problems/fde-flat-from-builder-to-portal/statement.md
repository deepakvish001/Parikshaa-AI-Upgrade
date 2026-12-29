Turn one flat from the builder's system into a listing for our portal, or name the fields that do not fit.

Both systems know the same flats in their own words. On the first try a flat of ₹64.07 lakh was a paisa wrong, and flats with an unknown code were shown as available.

**Write `to_listing(unit)`.** `unit` is one record of the builder. Return `{"listing": {...}}` with exactly these six fields:

| Ours | From theirs |
|---|---|
| `ref` | `prj`, then `/`, then `unit_no`; both are texts that are not empty |
| `bedrooms` | `config`: a digit `1` to `9`, any number of spaces, then `BHK` in capital or small letters: that digit. Or `1RK`, written the same way: `0` |
| `area_sqft` | `area`, a whole number above 0. `area_unit` is `SQFT` or `SQM`; one square metre is 10.764 square feet, rounded to the nearest whole, a half up |
| `price_paise` | `price_lakh`, a text with digits and perhaps a point and one or two digits more. One lakh is 100000 rupees, one rupee 100 paise. `None` means "price on request" and stays `None` |
| `status` | `stat`: `AV` is `available`, `BK` is `held`, `SD` and `RG` are both `sold` |
| `ready_from` | `possession`: `RTM` is `now`; `MM/YYYY` with a month from `01` to `12` becomes `YYYY-MM` |

A text must fit its rule exactly: one space too many, and it does not.

If a field of theirs is missing or does not fit, **return `{"problems": [...]}` instead**: the names of **all** such fields of theirs, in any order, and no listing. Their other fields do not matter.
