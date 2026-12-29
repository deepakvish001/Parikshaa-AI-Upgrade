Put the programs of a release into waves, so that each is installed after the ones it needs.

A metro's release brings new versions of several programs. Last month the ticket screens went first, asked the old fare server for "day passes", and every machine showed an error.

**Write `plan_night(release, installed)`.**

- `release`: for each program, `{"version": "3.2.0", "needs": {"clock": "1.4.0"}}`. `needs` names other programs, each with the **oldest version** that will do.
- `installed`: the version of each program that runs today. A program new to the metro is not there.

Versions are compared number by number: `1.10.0` is newer than `1.9.0`. For every need, look in this order:

1. The version **installed today** is new enough: nothing to wait for, even if the release brings a newer one.
2. The release brings a version that is new enough: this program goes in a **later wave** than that one.
3. Neither: the need is missing.

**Return one of these dicts:**

- `{"missing": [[program, needed program, version], …]}`: all missing needs, sorted, if there is any;
- otherwise `{"circle": [names]}`: if programs wait for each other in a circle, so that no order exists. Only the programs **on** a circle, sorted, not those that merely wait behind one;
- otherwise `{"waves": [[names], …]}`: every program in the earliest wave it can go in, the names in a wave sorted. A wave is installed all at the same time.
