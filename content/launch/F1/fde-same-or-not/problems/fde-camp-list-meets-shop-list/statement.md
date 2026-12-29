After an eye camp, an opticians' chain wants to know which of the camp's patients are already its customers. The manager explains how the front desk does it: "We look for the phone. If that does not settle it, the email. And if that does not settle it, the name with the city."

**Write `find_customer(patient, shop)`.** `patient` is a dict and `shop` is a list of dicts. All have `id`, `phone`, `email`, `name` and `city`. The fields are cleaned already; `None` means that the field is missing.

Start with the whole shop list as the candidates and take three steps:

1. `phone`: the same phone
2. `email`: the same email
3. `name and city`: the same name **and** the same city

In each step, look only among the candidates you still have:

- **exactly one** of them fits: this is the customer, stop here;
- **two or more** fit: they become the candidates for the next step;
- **none** fits: the step tells you nothing, and the candidates stay as they were.

A missing field never fits, not even another missing field. If the patient or the customer lacks the name or the city, step 3 does not fit.

Return a dict with `how` and `ids`:

- a customer was found: `how` is the step's name (`"phone"`, `"email"` or `"name and city"`), `ids` holds that one id;
- the steps ended, and some step had found two or more: `how` is `"ask"`, and `ids` holds the candidates left, in the order of the shop list;
- no step found anybody: `how` is `"new"`, and `ids` is empty.
